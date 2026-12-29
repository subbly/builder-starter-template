// This file belongs to Subbly. It connects the site to its database.
import 'server-only'
import { d1Codecs } from 'drizzle-orm/d1'
import { drizzle, type SqliteProxyExecutors } from 'drizzle-orm/sqlite-proxy'
import { headers } from 'next/headers'
import { connection } from 'next/server'
import { relations } from './relations'

type Row = unknown[] & Record<string, unknown>
type Answer = { columns: string[]; rows: Row[] }
type RowMode = 'array' | 'object'

class DatabaseError extends Error {
  name = 'DatabaseError'

  constructor(
    message = 'The database did not answer',
    readonly code = 'unavailable',
  ) {
    super(message)
  }
}

// The reason goes to the log of the site. A message can hold a value of a row in single quotes.
const fail = (message?: string, code?: string): never => {
  const error = new DatabaseError(message, code)

  console.error(`${error.name} ${error.code}: ${error.message.replace(/'[^]*'/, "'...'")}`)

  throw error
}

const call = async (path: string, body: object) => {
  await connection()

  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return fail('The database cannot be read during a build')
  }

  const address = process.env.SUBBLY_DATABASE_URL ?? ''

  if (!URL.canParse(address)) {
    return fail('This site has no database yet')
  }

  const { origin, username, password } = new URL(address)
  const response = await fetch(`${origin}/v1/${path}`, {
    method: 'POST',
    cache: 'no-store',
    redirect: 'error',
    headers: { authorization: `Bearer ${username}.${password}` },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(5000),
  }).catch(() => fail())
  const answer = await response.json().catch(() => fail())

  if (!response.ok) {
    return fail(answer?.error?.message, answer?.error?.code)
  }

  return answer
}

// The database limits how many rows one visitor can save in a minute.
const visitor = async () => (await headers()).get('x-nf-client-connection-ip') ?? undefined

const query = async (sql: string, values: unknown[]): Promise<Answer> => {
  const isRead = sql.startsWith('select')

  return call('query', { sql, values, visitor: isRead ? undefined : await visitor() })
}

const shape = ({ columns, rows }: Answer, rowMode?: RowMode) => {
  if (rowMode !== 'object') {
    return rows
  }

  return rows.map((row) => Object.fromEntries(columns.map((name, at) => [name, row[at]])) as Row)
}

const executors: SqliteProxyExecutors = {
  run: query,
  all: async (sql: string, values: unknown[], rowMode?: RowMode) => {
    return shape(await query(sql, values), rowMode)
  },
  get: async (sql: string, values: unknown[], rowMode?: RowMode) => {
    return shape(await query(sql, values), rowMode)[0]
  },
  batch: async (batch) => {
    const statements = batch.map(({ sql, params }) => ({ sql, values: params }))
    const answer = await call('batch', { statements, visitor: await visitor() })

    return batch.map(({ method, rowMode }, at) => {
      const rows = shape(answer.results[at], rowMode)

      return method === 'get' ? rows[0] : rows
    })
  },
}

// Tells Next to make the page on every visit, like the first line of call(). Next needs both: it
// answers with an error, which Drizzle would hide in a call, or with a wait, which only a call can do.
const logger = { logQuery: () => void connection() }

export const db = drizzle(executors, { relations, codecs: d1Codecs, logger })
