import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function JavaScriptPage() {
  return (
    <Page
      path="/javascript"
      title="JavaScript Essentials"
      intro="The parts of the language that interviewers actually probe. Skip the trivia. Focus on the things that change how you think about real code."
    >
      <h2>Values, references, and equality</h2>
      <p>
        Numbers, strings, booleans, null, and undefined are values. They
        are copied. Objects, arrays, and functions are references. They
        point to the same thing in memory.
      </p>
      <pre>
        <code>{`let a = 1
let b = a
b = 2
console.log(a) // 1, value was copied

const x = { n: 1 }
const y = x
y.n = 2
console.log(x.n) // 2, same reference`}</code>
      </pre>
      <p>
        Use <code>===</code> almost always. <code>==</code> does type
        coercion that surprises people.
      </p>

      <h2>var, let, const</h2>
      <ul>
        <li>
          <code>var</code> is function scoped and hoisted. Stop using it.
        </li>
        <li>
          <code>let</code> is block scoped and lets you reassign.
        </li>
        <li>
          <code>const</code> is block scoped and prevents reassignment.
          The object inside is still mutable.
        </li>
      </ul>
      <pre>
        <code>{`const user = { name: 'Sara' }
user.name = 'Omar' // ok, the variable still points to the same object
user = {}          // error, you cannot rebind a const`}</code>
      </pre>

      <h2>Hoisting</h2>
      <p>
        Function declarations are hoisted with their body. Variables
        declared with <code>let</code> and <code>const</code> are hoisted
        but not initialized, so reading them before the line they appear
        on throws a ReferenceError. This zone is called the temporal dead
        zone.
      </p>

      <h2>Scope and closures</h2>
      <p>
        A closure is a function that remembers the variables from where
        it was created. This is one of the most asked topics in
        interviews.
      </p>
      <pre>
        <code>{`function makeCounter() {
  let count = 0
  return () => {
    count += 1
    return count
  }
}
const next = makeCounter()
next() // 1
next() // 2
// "count" lives on inside the inner function`}</code>
      </pre>
      <Callout kind="tip">
        Whenever you write a function inside another function, you are
        making a closure. Every event handler in React is a closure over
        the props and state at that render.
      </Callout>

      <h2>this</h2>
      <p>
        The value of <code>this</code> depends on how the function is
        called, not where it is written. Arrow functions are different.
        They take <code>this</code> from the surrounding scope.
      </p>
      <pre>
        <code>{`const obj = {
  name: 'Ali',
  greet() { console.log(this.name) },
}
obj.greet() // "Ali", this is obj

const fn = obj.greet
fn() // undefined, this is no longer obj

obj.greet.call({ name: 'Layla' }) // "Layla", call sets this`}</code>
      </pre>

      <h2>The event loop</h2>
      <p>
        JavaScript runs on a single thread. The event loop decides what
        runs next.
      </p>
      <ol>
        <li>The current piece of code runs to the end.</li>
        <li>
          All microtasks run next. Promise <code>.then</code> callbacks
          and <code>queueMicrotask</code> live here.
        </li>
        <li>
          Then one macrotask runs. <code>setTimeout</code>,{' '}
          <code>setInterval</code>, and IO callbacks live here.
        </li>
        <li>The browser may render between macrotasks.</li>
      </ol>
      <pre>
        <code>{`console.log('1')
setTimeout(() => console.log('2'))
Promise.resolve().then(() => console.log('3'))
console.log('4')

// 1, 4, 3, 2`}</code>
      </pre>
      <Callout kind="warn">
        Long synchronous work blocks the page. Break heavy loops with{' '}
        <code>await new Promise(r =&gt; setTimeout(r, 0))</code> or move
        them to a Web Worker.
      </Callout>

      <h2>Promises and async / await</h2>
      <p>
        A promise is an object that will eventually be a value or an
        error. <code>async</code> functions always return a promise.{' '}
        <code>await</code> pauses inside an async function until the
        promise settles.
      </p>
      <pre>
        <code>{`async function loadUser(id) {
  try {
    const res = await fetch(\`/api/users/\${id}\`)
    if (!res.ok) throw new Error('Bad status')
    return await res.json()
  } catch (err) {
    console.error(err)
    return null
  }
}`}</code>
      </pre>

      <h3>Run things in parallel</h3>
      <Compare
        badLabel="Slow (one after another)"
        goodLabel="Fast (in parallel)"
        bad={
          <pre>
            <code>{`const a = await fetchA()
const b = await fetchB()
const c = await fetchC()`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`const [a, b, c] = await Promise.all([
  fetchA(),
  fetchB(),
  fetchC(),
])`}</code>
          </pre>
        }
      />

      <h3>Promise.all vs allSettled vs race vs any</h3>
      <ul>
        <li>
          <code>Promise.all</code> resolves with all results, fails fast
          on the first error.
        </li>
        <li>
          <code>Promise.allSettled</code> waits for all of them, gives
          you status for each.
        </li>
        <li>
          <code>Promise.race</code> resolves or rejects with whichever
          settles first.
        </li>
        <li>
          <code>Promise.any</code> resolves with the first success.
        </li>
      </ul>

      <h2>Prototypes and classes</h2>
      <p>
        Every object has a prototype. When you read a property, JS looks
        on the object, then on the prototype, then on the prototype of
        the prototype, until it hits null. Classes are a nicer syntax for
        this.
      </p>
      <pre>
        <code>{`class Animal {
  constructor(name) { this.name = name }
  speak() { return \`\${this.name} makes a sound\` }
}
class Dog extends Animal {
  speak() { return \`\${this.name} barks\` }
}`}</code>
      </pre>

      <h2>Useful array methods</h2>
      <p>Know these by heart. They show up everywhere.</p>
      <pre>
        <code>{`const nums = [1, 2, 3, 4]

nums.map(n => n * 2)           // [2, 4, 6, 8]
nums.filter(n => n % 2 === 0)  // [2, 4]
nums.reduce((sum, n) => sum + n, 0) // 10
nums.find(n => n > 2)          // 3
nums.some(n => n > 3)          // true
nums.every(n => n > 0)         // true
nums.flatMap(n => [n, n * 10]) // [1, 10, 2, 20, 3, 30, 4, 40]
nums.at(-1)                    // 4 (negative index)`}</code>
      </pre>

      <h2>Destructuring and spread</h2>
      <pre>
        <code>{`const user = { id: 1, name: 'Mira', age: 28 }
const { name, ...rest } = user
// name = 'Mira', rest = { id: 1, age: 28 }

const a = [1, 2]
const b = [3, 4]
const merged = [...a, ...b] // [1, 2, 3, 4]

function greet({ name = 'friend' } = {}) {
  return \`Hello, \${name}\`
}`}</code>
      </pre>

      <h2>Optional chaining and nullish coalescing</h2>
      <pre>
        <code>{`const city = user?.address?.city ?? 'Unknown'
// undefined or null on the left -> "Unknown"
// 0 or "" on the left -> kept as is`}</code>
      </pre>
      <Callout kind="tip">
        <code>??</code> only falls back on null and undefined.{' '}
        <code>||</code> also falls back on 0, empty string, and false,
        which is usually not what you want.
      </Callout>

      <h2>Modules</h2>
      <p>
        Use ES modules. Each file has its own scope. Use named exports
        for most things. Default exports are fine for the main thing in a
        file.
      </p>
      <pre>
        <code>{`// math.js
export function add(a, b) { return a + b }
export const PI = 3.14

// app.js
import { add, PI } from './math.js'`}</code>
      </pre>

      <h2>Map and Set</h2>
      <p>
        Use <code>Map</code> when keys are not strings, or when you need
        size and iteration order. Use <code>Set</code> for unique items
        and fast lookup.
      </p>
      <pre>
        <code>{`const seen = new Set()
for (const id of ids) {
  if (seen.has(id)) continue
  seen.add(id)
}`}</code>
      </pre>

      <h2>Common gotchas</h2>
      <ul>
        <li>
          <code>typeof null</code> is <code>'object'</code>. A historical
          bug we live with.
        </li>
        <li>
          <code>NaN</code> is not equal to anything, including itself.
          Use <code>Number.isNaN</code>.
        </li>
        <li>
          Floating point math is not exact. <code>0.1 + 0.2</code> is not{' '}
          <code>0.3</code>. Round at display time or use integers (cents,
          not dollars).
        </li>
        <li>
          <code>for...in</code> iterates keys, including inherited ones.
          Prefer <code>for...of</code> for arrays and{' '}
          <code>Object.entries</code> for objects.
        </li>
        <li>
          Mutating a parameter inside a function changes the original
          object outside. Clone when you do not want this.
        </li>
      </ul>

      <Callout kind="note">
        If you can explain closures, the event loop, and{' '}
        <code>this</code> with simple examples, you have already passed
        most JS interview screens.
      </Callout>
    </Page>
  )
}
