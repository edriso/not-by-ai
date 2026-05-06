import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function TypeScriptPage() {
  return (
    <Page
      path="/typescript"
      title="TypeScript Essentials"
      intro="Types are not paperwork. They are a tool that catches bugs at the moment you type the code, and they make AI assistants way more helpful because they understand your shapes."
    >
      <h2>Why TypeScript</h2>
      <ul>
        <li>You catch typos and shape mistakes before you run the code.</li>
        <li>Your editor gives accurate autocomplete and refactor support.</li>
        <li>Code is easier to read because the shapes are written down.</li>
        <li>AI tools follow your types, so they make fewer wrong guesses.</li>
      </ul>

      <h2>Basic types</h2>
      <pre>
        <code>{`let name: string = 'Sara'
let age: number = 28
let isAdmin: boolean = false
let tags: string[] = ['react', 'ts']
let user: { id: number; name: string } = { id: 1, name: 'Sara' }

// avoid "any" almost always
// prefer "unknown" when you do not know the shape yet
function parse(input: unknown) {
  if (typeof input === 'string') {
    return input.toUpperCase() // narrowed to string
  }
}`}</code>
      </pre>

      <h2>type vs interface</h2>
      <p>
        Use <code>type</code> for unions, primitives, and any shape.
        Use <code>interface</code> when you want declaration merging or
        when you are modeling a class or public API. In day to day app
        code, pick one and be consistent. <code>type</code> works
        everywhere.
      </p>
      <pre>
        <code>{`type Status = 'idle' | 'loading' | 'error' | 'success'

type User = {
  id: number
  name: string
  role: 'admin' | 'editor' | 'viewer'
}

interface Repo {
  id: number
  name: string
}`}</code>
      </pre>

      <h2>Union and intersection</h2>
      <pre>
        <code>{`type Loading = { status: 'loading' }
type Loaded  = { status: 'loaded'; data: User }
type Failed  = { status: 'failed'; error: string }

type Result = Loading | Loaded | Failed

function render(r: Result) {
  if (r.status === 'loading') return 'Loading...'
  if (r.status === 'failed')  return r.error
  return r.data.name // narrowed to Loaded
}`}</code>
      </pre>
      <Callout kind="tip">
        Discriminated unions are the most useful TypeScript pattern in
        real apps. Use a literal field like <code>status</code> or{' '}
        <code>kind</code> so the compiler can narrow the rest.
      </Callout>

      <h2>Generics</h2>
      <p>
        A generic is a type variable. Use it when you want a function or
        type that works for many shapes without losing type info.
      </p>
      <pre>
        <code>{`function first<T>(items: T[]): T | undefined {
  return items[0]
}

const a = first([1, 2, 3])      // number | undefined
const b = first(['a', 'b'])     // string | undefined

type ApiResponse<T> = {
  data: T
  error: string | null
}`}</code>
      </pre>

      <h2>Utility types you will use weekly</h2>
      <pre>
        <code>{`type User = { id: number; name: string; email: string }

type UserKeys   = keyof User                 // 'id' | 'name' | 'email'
type Partial1   = Partial<User>              // all fields optional
type Required1  = Required<User>             // all fields required
type ReadOnly1  = Readonly<User>             // no mutations
type PickName   = Pick<User, 'id' | 'name'>  // only id and name
type NoEmail    = Omit<User, 'email'>        // everything except email
type Status     = 'idle' | 'loading' | 'error'
type NoIdle     = Exclude<Status, 'idle'>    // 'loading' | 'error'
type OnlyIdle   = Extract<Status, 'idle'>    // 'idle'`}</code>
      </pre>

      <h2>Function types</h2>
      <pre>
        <code>{`type Compare<T> = (a: T, b: T) => number

const byAge: Compare<{ age: number }> = (a, b) => a.age - b.age

// Parameters and ReturnType extract pieces of a function type
type Args = Parameters<typeof byAge>     // [{ age: number }, { age: number }]
type Out  = ReturnType<typeof byAge>     // number`}</code>
      </pre>

      <h2>Narrowing</h2>
      <p>
        TypeScript follows your <code>if</code> checks. Lean on this. It
        is cleaner than casting.
      </p>
      <pre>
        <code>{`function len(x: string | string[]) {
  if (typeof x === 'string') return x.length
  return x.length // narrowed to string[]
}

function greet(user: User | null) {
  if (!user) return 'no user'
  return user.name // narrowed to User
}`}</code>
      </pre>

      <h2>Type guards</h2>
      <pre>
        <code>{`type Cat = { kind: 'cat'; meow: () => void }
type Dog = { kind: 'dog'; bark: () => void }

function isCat(animal: Cat | Dog): animal is Cat {
  return animal.kind === 'cat'
}

function speak(a: Cat | Dog) {
  if (isCat(a)) a.meow()
  else a.bark()
}`}</code>
      </pre>

      <h2>Readonly and as const</h2>
      <Compare
        bad={
          <pre>
            <code>{`const ROLES = ['admin', 'user']
type Role = typeof ROLES[number]
// Role = string, too wide`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`const ROLES = ['admin', 'user'] as const
type Role = typeof ROLES[number]
// Role = 'admin' | 'user'`}</code>
          </pre>
        }
      />

      <h2>Avoid these mistakes</h2>
      <ul>
        <li>
          Do not sprinkle <code>any</code>. It silently turns off
          everything.
        </li>
        <li>
          Do not cast with <code>as</code> unless you can defend it. It
          is a promise to the compiler.
        </li>
        <li>
          Do not type a value when TS already knows. Let inference work.
        </li>
        <li>
          Do not use overloads when a discriminated union is enough.
        </li>
      </ul>

      <h2>tsconfig settings worth turning on</h2>
      <ul>
        <li><code>strict: true</code> turns on the strict family.</li>
        <li><code>noUncheckedIndexedAccess</code> makes <code>arr[i]</code> include <code>undefined</code>.</li>
        <li><code>noImplicitOverride</code> forces the <code>override</code> keyword.</li>
        <li><code>exactOptionalPropertyTypes</code> separates missing from <code>undefined</code>.</li>
      </ul>

      <Callout kind="note">
        Good types describe your domain in plain words. If you can read a
        type and understand the feature, you wrote it well.
      </Callout>
    </Page>
  )
}
