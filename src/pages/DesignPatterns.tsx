import Page from '../components/Page'
import Callout from '../components/Callout'

export default function DesignPatterns() {
  return (
    <Page
      path="/design-patterns"
      title="Design Patterns"
      intro="A pattern is a name for a solution that comes up again and again. You do not need to memorize all of them. You need to recognize the few that show up in real React and Node code."
    >
      <h2>Why patterns matter</h2>
      <p>
        Patterns are vocabulary. When you say "this is a strategy" or
        "let us use a factory here", everyone in the room can picture
        the shape. They are also a way for AI tools to give you better
        code, because the patterns are well known.
      </p>
      <Callout kind="warn">
        Do not force a pattern just because it has a fancy name. Apply
        it when the problem really needs it. Most code does not.
      </Callout>

      <h2>Singleton</h2>
      <p>
        One instance shared across the whole app. Useful for things
        like a database client or a logger. In Node and JavaScript,
        modules are already singletons, so you usually get this for
        free.
      </p>
      <pre>
        <code>{`// db.js (a module is a natural singleton)
import { MongoClient } from 'mongodb'

const client = new MongoClient(process.env.MONGO_URL)
export default client`}</code>
      </pre>

      <h2>Factory</h2>
      <p>
        A function that creates and returns an object. Useful when the
        creation logic is messy, or when you want to swap the concrete
        type without changing the callers.
      </p>
      <pre>
        <code>{`function createUser({ name, role = 'viewer' }) {
  return {
    id: crypto.randomUUID(),
    name,
    role,
    createdAt: new Date(),
  }
}`}</code>
      </pre>

      <h2>Strategy</h2>
      <p>
        Different ways to do the same thing, picked at runtime. Each
        strategy has the same shape, so the caller does not care which
        one it gets.
      </p>
      <pre>
        <code>{`const sorters = {
  byName:  (a, b) => a.name.localeCompare(b.name),
  byDate:  (a, b) => +b.createdAt - +a.createdAt,
  byScore: (a, b) => b.score - a.score,
}

function sortUsers(users, key) {
  return [...users].sort(sorters[key])
}`}</code>
      </pre>

      <h2>Observer (pub / sub)</h2>
      <p>
        One thing emits events, many things listen. The DOM, Node
        EventEmitter, and many React state libraries use this.
      </p>
      <pre>
        <code>{`function createBus() {
  const listeners = new Set()
  return {
    on(fn)   { listeners.add(fn);    return () => listeners.delete(fn) },
    emit(ev) { listeners.forEach(fn => fn(ev)) },
  }
}`}</code>
      </pre>

      <h2>Adapter</h2>
      <p>
        Convert one interface into another so two pieces of code can
        work together. You meet this often when an old API and a new one
        must coexist.
      </p>
      <pre>
        <code>{`// new code expects { id, fullName }
function adaptOldUser(oldUser) {
  return {
    id: oldUser.user_id,
    fullName: \`\${oldUser.first_name} \${oldUser.last_name}\`,
  }
}`}</code>
      </pre>

      <h2>Decorator</h2>
      <p>
        Wrap a function or object to add behavior without changing the
        original. Logging, caching, retries, and access checks are all
        good fits.
      </p>
      <pre>
        <code>{`function withLogging(fn) {
  return (...args) => {
    console.log('call', fn.name, args)
    const result = fn(...args)
    console.log('return', fn.name, result)
    return result
  }
}

const safeAdd = withLogging((a, b) => a + b)`}</code>
      </pre>

      <h2>Module pattern</h2>
      <p>
        Hide internals, expose a small public API. With ES modules,
        anything you do not export is private. That is the modern way.
      </p>

      <h2>Frontend specific patterns</h2>

      <h3>Container and presenter</h3>
      <p>
        One component owns the data and logic. Another component just
        renders. Less common today since hooks made the split optional,
        but the idea is still useful for keeping render code easy to read.
      </p>

      <h3>Higher order component</h3>
      <p>
        A function that takes a component and returns a new one with
        extra behavior. Older React style. Replaced in most cases by
        custom hooks.
      </p>

      <h3>Render props</h3>
      <p>
        A component takes a function as a child and calls it with data.
        Mostly replaced by hooks but still seen in libraries like
        TanStack Table.
      </p>

      <h3>Custom hooks (the modern default)</h3>
      <p>
        Wrap stateful logic in a function that starts with{' '}
        <code>use</code>. Components share the behavior without sharing
        rendering. This pattern replaces most HOCs and render props.
      </p>

      <h3>Compound components</h3>
      <p>
        A parent component and child components designed together. The
        parent shares context. The children read it. This is how
        libraries like Radix and Headless UI build their menus and
        dialogs.
      </p>
      <pre>
        <code>{`<Tabs defaultValue="overview">
  <Tabs.List>
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="details">Details</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="overview">...</Tabs.Panel>
  <Tabs.Panel value="details">...</Tabs.Panel>
</Tabs>`}</code>
      </pre>

      <h3>Provider pattern</h3>
      <p>
        A context provider at the top, hooks that read it deeper down.
        Used for theme, auth, query client, and feature flags.
      </p>

      <h2>Backend specific patterns</h2>

      <h3>Repository</h3>
      <p>
        A class or module that hides the database behind methods like{' '}
        <code>findById</code> and <code>save</code>. Lets you change the
        DB without changing the rest of the code.
      </p>

      <h3>Service</h3>
      <p>
        A layer that holds business rules. Routes call services.
        Services call repositories. This keeps Express handlers thin.
      </p>

      <h3>Middleware (chain of responsibility)</h3>
      <p>
        Express, Koa, and Nest all use this. Each step can pass the
        request along, change it, or stop it.
      </p>

      <h3>Queue and worker</h3>
      <p>
        For slow work like sending emails or generating reports, push a
        job onto a queue (BullMQ, RabbitMQ, SQS) and let a worker
        process it. The HTTP request returns fast.
      </p>

      <h2>Anti patterns to know by name</h2>
      <ul>
        <li>
          <strong>God object.</strong> One file or class that does
          everything. Splits poorly and breaks tests.
        </li>
        <li>
          <strong>Spaghetti.</strong> No layers. Every file talks to
          every other file. Hard to change anything safely.
        </li>
        <li>
          <strong>Magic numbers and strings.</strong> Values with no
          name. Move them to constants.
        </li>
        <li>
          <strong>Premature abstraction.</strong> Building a generic
          framework before you have three real cases.
        </li>
        <li>
          <strong>Copy paste programming.</strong> Hide the duplicate
          first, then ask if it should be one function.
        </li>
      </ul>

      <Callout kind="note">
        In an interview, when asked about patterns, name two or three
        you have actually used. Then explain when not to use them. That
        sounds far more senior than reciting the gang of four.
      </Callout>
    </Page>
  )
}
