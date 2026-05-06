import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function NodePage() {
  return (
    <Page
      path="/node"
      title="Node and Express"
      intro="The backend half of the MERN stack. Node runs JavaScript outside the browser, and Express is the small framework most teams use to expose HTTP APIs."
    >
      <h2>How Node really works</h2>
      <p>
        Node is single threaded for your code, just like the browser.
        The trick is that I/O (network, file system, database) is
        non blocking. Node hands those tasks to the operating system,
        keeps running, and picks up the result when it is ready. This is
        why Node handles thousands of connections without breaking a
        sweat.
      </p>
      <p>
        Heavy CPU work blocks Node. If you need to crunch numbers, use a
        worker thread or a queue.
      </p>

      <h2>The Node event loop</h2>
      <ol>
        <li><strong>Timers.</strong> <code>setTimeout</code>, <code>setInterval</code>.</li>
        <li><strong>Pending I/O callbacks.</strong></li>
        <li><strong>Idle, prepare.</strong> Internal use.</li>
        <li><strong>Poll.</strong> Wait for I/O, run callbacks.</li>
        <li><strong>Check.</strong> <code>setImmediate</code>.</li>
        <li><strong>Close callbacks.</strong></li>
      </ol>
      <p>
        Microtasks (promises and <code>process.nextTick</code>) run
        between every step.
      </p>

      <h2>CommonJS vs ES Modules</h2>
      <p>
        Old Node code uses <code>require</code> and{' '}
        <code>module.exports</code>. Modern Node supports{' '}
        <code>import</code> and <code>export</code>. Use ESM in new
        projects. Set <code>"type": "module"</code> in your{' '}
        <code>package.json</code>.
      </p>

      <h2>Express in five minutes</h2>
      <pre>
        <code>{`import express from 'express'

const app = express()
app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ error: 'Not found' })
    res.json(user)
  } catch (err) {
    next(err)
  }
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Server error' })
})

app.listen(3000)`}</code>
      </pre>

      <h2>Middleware</h2>
      <p>
        Middleware is a function with the shape{' '}
        <code>(req, res, next)</code>. Express runs them in order. Each
        one can read, change, or finish the request.
      </p>
      <ul>
        <li>Body parsing: <code>express.json()</code>.</li>
        <li>Logging: morgan or pino.</li>
        <li>CORS: the cors package.</li>
        <li>Auth: read the token, attach the user to <code>req</code>.</li>
        <li>Validation: zod or joi schemas at the route boundary.</li>
        <li>Error handler: an Express middleware that takes four args.</li>
      </ul>

      <Callout kind="tip">
        Order matters. Body parsing before routes. Auth before protected
        routes. Error handler last.
      </Callout>

      <h2>REST API design</h2>
      <ul>
        <li>Use nouns for resources: <code>/users</code>, <code>/orders</code>.</li>
        <li>Use HTTP verbs for actions: GET, POST, PATCH, DELETE.</li>
        <li>Use real status codes. 200, 201, 204, 400, 401, 403, 404, 409, 422, 429, 500.</li>
        <li>Use plural resource names.</li>
        <li>Nest only one level deep: <code>/users/:id/orders</code>.</li>
        <li>Use query params for filters and pagination, not the path.</li>
        <li>Return predictable JSON shapes. <code>{`{ data, error, meta }`}</code> works well.</li>
      </ul>

      <Compare
        bad={
          <pre>
            <code>{`POST /getUser
POST /deleteUser
POST /makeAdmin`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`GET    /users/:id
DELETE /users/:id
PATCH  /users/:id  { role: 'admin' }`}</code>
          </pre>
        }
      />

      <h2>Validation at the boundary</h2>
      <p>
        Trust nothing that comes from the network. Validate every body,
        param, and query before you use it. Zod is the most popular tool
        and it gives you a TS type for free.
      </p>
      <pre>
        <code>{`import { z } from 'zod'

const CreateUser = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  age: z.number().int().min(13),
})

app.post('/users', (req, res) => {
  const parsed = CreateUser.safeParse(req.body)
  if (!parsed.success) {
    return res.status(422).json({ error: parsed.error.flatten() })
  }
  // parsed.data is fully typed
})`}</code>
      </pre>

      <h2>Async errors and try / catch</h2>
      <p>
        An <code>async</code> route that throws does not get caught by
        Express by default. Always catch and call <code>next(err)</code>,
        or use a small wrapper.
      </p>
      <pre>
        <code>{`const wrap = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next)

app.get('/users/:id', wrap(async (req, res) => {
  const user = await User.findById(req.params.id)
  res.json(user)
}))`}</code>
      </pre>
      <Callout kind="note">
        Express 5 catches async errors automatically. If you are on
        Express 5+, you can drop the wrapper.
      </Callout>

      <h2>Auth basics</h2>
      <ul>
        <li>
          <strong>Sessions with cookies</strong> are the default for
          server rendered apps. The browser sends the cookie on every
          request. Cookies must be <code>HttpOnly</code>,{' '}
          <code>Secure</code>, and <code>SameSite</code>.
        </li>
        <li>
          <strong>JWTs</strong> are tokens you sign and check on every
          request. Useful for mobile apps and APIs that span domains.
          Keep them short lived. Store in memory or HttpOnly cookies,
          never in localStorage if you can avoid it.
        </li>
        <li>
          <strong>OAuth</strong> for "Sign in with Google" and friends.
          Use a library, do not roll your own.
        </li>
      </ul>

      <h2>Security checklist</h2>
      <ul>
        <li>Use <code>helmet</code> for safe HTTP headers.</li>
        <li>Use <code>cors</code> with an explicit allowlist of origins.</li>
        <li>Rate limit authentication and write endpoints.</li>
        <li>Hash passwords with <code>bcrypt</code> or <code>argon2</code>. Never store plain text.</li>
        <li>Sanitize anything that ends up in HTML to avoid XSS.</li>
        <li>Use parameterized queries (Mongoose does this for you).</li>
        <li>Keep secrets in environment variables, not in git.</li>
      </ul>

      <h2>Logging and observability</h2>
      <ul>
        <li>Use a structured logger like pino. Plain <code>console.log</code> does not scale.</li>
        <li>Always log a request id so you can trace one request across services.</li>
        <li>Log errors with stack traces, never just the message.</li>
        <li>Send metrics and traces somewhere (Grafana, Datadog, Sentry).</li>
      </ul>

      <h2>Streams</h2>
      <p>
        Streams move data in chunks instead of loading it all at once.
        Use them for big files, large API responses, and pipes. The
        modern way is async iterators and the <code>pipeline</code>{' '}
        helper.
      </p>
      <pre>
        <code>{`import { pipeline } from 'node:stream/promises'
import { createReadStream, createWriteStream } from 'node:fs'
import { createGzip } from 'node:zlib'

await pipeline(
  createReadStream('input.txt'),
  createGzip(),
  createWriteStream('input.txt.gz'),
)`}</code>
      </pre>

      <h2>When not to use Express</h2>
      <p>
        Express is the safe default. Newer options solve specific
        problems:
      </p>
      <ul>
        <li><strong>Fastify</strong> is faster and has built in schema validation.</li>
        <li><strong>Hono</strong> runs on the edge (Cloudflare, Bun, Deno) and is tiny.</li>
        <li><strong>NestJS</strong> gives you structure for big team projects.</li>
        <li><strong>Next.js, Remix</strong> if your backend mostly serves a React app, you can do both with one framework.</li>
      </ul>

      <Callout kind="note">
        Knowing Express well is enough for most interviews. The patterns
        (middleware, routing, validation, error handling) transfer to
        every other framework.
      </Callout>
    </Page>
  )
}
