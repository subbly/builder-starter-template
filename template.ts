import { Template, ReadyCmd } from 'e2b'
import { MARKETPLACES_DIR } from './marketplace'

const UV_VERSION = '0.12.10'
const PYTHON_VERSION = '3.13'
const NETLIFY_CLI_VERSION = '27.5.0'
const PLAYWRIGHT_MCP_VERSION = '0.0.86'
const GLOBAL_PACKAGES = [
  `netlify-cli@${NETLIFY_CLI_VERSION}`,
  'pnpm',
  'pm2@7.0.4',
  'shadcn',
  'tsx',
  `@playwright/mcp@${PLAYWRIGHT_MCP_VERSION}`,
]

export type Environment = 'dev' | 'production'

export const createTemplate = (environment: Environment) => {
  return Template()
    .fromImage('node:24-slim')
    .setUser('root')
    .runCmd(
      'apt-get update && apt-get install -y git curl lsof ripgrep jq unzip zip file poppler-utils python3 inotify-tools && rm -rf /var/lib/apt/lists/*'
    )
    .runCmd(
      `curl -LsSf https://astral.sh/uv/${UV_VERSION}/install.sh | env UV_INSTALL_DIR=/usr/local/bin UV_NO_MODIFY_PATH=1 sh`
    )
    .runCmd(
      `env UV_PYTHON_INSTALL_DIR=/opt/uv/python UV_PYTHON_BIN_DIR=/usr/local/bin uv python install ${PYTHON_VERSION} --default`
    )
    .runCmd(`npm install -g ${GLOBAL_PACKAGES.join(' ')}`)
    .runCmd(
      'HOME=/home/user node "$(npm root -g)/@playwright/mcp/node_modules/playwright/cli.js" install --with-deps chromium && chown -R user:user /home/user'
    )
    .copy('main', '/project/workspace/main')
    .copy('.subbly', '/project/workspace/.subbly')
    .copy(MARKETPLACES_DIR, '/project/workspace/.subbly/marketplaces')
    .copy('scripts', '/project/workspace/scripts')
    .copy('ecosystem.config.js', '/project/workspace/ecosystem.config.js')
    .copy('systemd/subbly-pm2.service', '/etc/systemd/system/subbly-pm2.service', { mode: 0o644 })
    .runCmd('systemctl enable subbly-pm2.service')
    .copy(`daemon/keys/${environment}.json`, '/etc/subbly/daemon-keys.json', { mode: 0o644 })
    .copy('daemon/src', '/tmp/subbly-daemon/src')
    .copy('daemon/vendor', '/tmp/subbly-daemon/vendor')
    .copy('daemon/install', '/tmp/subbly-daemon/install')
    .runCmd('sh /tmp/subbly-daemon/install/install.sh')
    .runCmd('chown -R user:user /project/workspace')
    .setUser('user')
    .runCmd('cd /project/workspace/main && pnpm install --dangerously-allow-all-builds')
    .runCmd(
      "cat /project/workspace/main/package.json /project/workspace/main/pnpm-lock.yaml | md5sum | cut -d' ' -f1 > /project/workspace/.subbly/deps-hash"
    )
    .runCmd(
      'pm2 install pm2-logrotate@3.0.0 && ' +
      'pm2 set pm2-logrotate:max_size 5M && ' +
      'pm2 set pm2-logrotate:retain 2 && ' +
      'pm2 set pm2-logrotate:compress false && ' +
      'pm2 set pm2-logrotate:workerInterval 30 && ' +
      'pm2 kill'
    )
    .setWorkdir('/project/workspace/main')
    .setStartCmd('sudo systemctl start subbly-pm2.service', readyWhenIdle())
}

const readyWhenIdle = () => {
  return new ReadyCmd('ss -tuln | grep -q :3000 && ! pgrep -f "pnpm insta[l]l"')
}
