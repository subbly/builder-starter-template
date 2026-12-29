import { defineRelations } from 'drizzle-orm'
import * as schema from './schema'

// Add relations as a second argument to read nested rows with db.query, for example:
// (r) => ({
//   posts: { comments: r.many.comments() },
//   comments: { post: r.one.posts({ from: r.comments.post_id, to: r.posts.id }) },
// })
export const relations = defineRelations(schema)
