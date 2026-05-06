import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function Refactoring() {
  return (
    <Page
      path="/refactoring"
      title="Refactoring"
      intro="Refactoring means changing the shape of code without changing what it does. The trick is doing it in small safe steps with tests as your seatbelt."
    >
      <h2>Why refactor</h2>
      <ul>
        <li>To make the next change easier.</li>
        <li>To remove duplication once a pattern is clear.</li>
        <li>To make the code match how the team talks about the problem.</li>
        <li>To pay back small bits of debt before they pile up.</li>
      </ul>
      <Callout kind="warn">
        Do not refactor and add a feature in the same commit. Two
        different things, two different commits. Reviewers and your
        future self will thank you.
      </Callout>

      <h2>Code smells (signs something is off)</h2>
      <ul>
        <li>
          <strong>Long function.</strong> If you cannot see the whole
          thing on one screen, it is doing too much.
        </li>
        <li>
          <strong>Long parameter list.</strong> Five plus parameters
          usually means a missing object.
        </li>
        <li>
          <strong>Duplicate code.</strong> The same shape in two places.
          Hide it once you see it the third time.
        </li>
        <li>
          <strong>Big switch / if chain.</strong> Often a sign you need
          a strategy or a lookup table.
        </li>
        <li>
          <strong>Feature envy.</strong> A function that pokes at
          another object more than its own.
        </li>
        <li>
          <strong>Magic numbers / strings.</strong> Move them to named
          constants.
        </li>
        <li>
          <strong>Comments that explain what.</strong> Rename the code
          so the comment is not needed.
        </li>
        <li>
          <strong>Shotgun surgery.</strong> One change forces edits all
          over the place. Layers are wrong.
        </li>
      </ul>

      <h2>Core refactoring techniques</h2>

      <h3>Rename</h3>
      <p>
        The smallest and most powerful refactor. A clearer name
        communicates intent and often reveals other improvements. Use
        your editor's rename, not search and replace.
      </p>

      <h3>Extract function</h3>
      <p>
        When part of a function does its own job, pull it out and give
        it a name.
      </p>
      <Compare
        bad={
          <pre>
            <code>{`function checkout(cart) {
  let total = 0
  for (const item of cart) total += item.price
  if (cart.length > 5) total *= 0.9
  // pay...
}`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`function totalFor(cart) {
  const subtotal = cart.reduce((s, i) => s + i.price, 0)
  return cart.length > 5 ? subtotal * 0.9 : subtotal
}

function checkout(cart) {
  const total = totalFor(cart)
  // pay...
}`}</code>
          </pre>
        }
      />

      <h3>Inline (the opposite of extract)</h3>
      <p>
        When a function is more confusing than the body it wraps,
        delete it and put the code back inline.
      </p>

      <h3>Replace conditional with polymorphism or lookup</h3>
      <Compare
        badLabel="A growing if chain"
        goodLabel="A lookup table"
        bad={
          <pre>
            <code>{`function priceOf(plan) {
  if (plan === 'free') return 0
  if (plan === 'pro')  return 9
  if (plan === 'team') return 29
  return 0
}`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`const PRICES = { free: 0, pro: 9, team: 29 }
const priceOf = (plan) => PRICES[plan] ?? 0`}</code>
          </pre>
        }
      />

      <h3>Introduce parameter object</h3>
      <Compare
        bad={
          <pre>
            <code>{`createUser(name, email, age, role, isActive)`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`createUser({ name, email, age, role, isActive })`}</code>
          </pre>
        }
      />

      <h3>Replace temp with query</h3>
      <p>
        If a temporary variable is only used once or twice, just call
        the expression. If it is reused, give it a clear name.
      </p>

      <h3>Guard clauses (early return)</h3>
      <Compare
        badLabel="Deep nesting"
        goodLabel="Flat with guards"
        bad={
          <pre>
            <code>{`function quote(user) {
  if (user) {
    if (user.isActive) {
      if (user.plan === 'pro') {
        return 9
      }
    }
  }
  return 0
}`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`function quote(user) {
  if (!user) return 0
  if (!user.isActive) return 0
  if (user.plan !== 'pro') return 0
  return 9
}`}</code>
          </pre>
        }
      />

      <h3>Split a long file or component</h3>
      <p>
        When a component grows past ~200 lines, look for sections that
        do their own job (a header, a list, a form) and pull them into
        their own files.
      </p>

      <h2>Principles to lean on</h2>
      <ul>
        <li>
          <strong>DRY.</strong> Don't Repeat Yourself. Each piece of
          knowledge has one home. But wait until you see the pattern
          three times before you abstract.
        </li>
        <li>
          <strong>KISS.</strong> Keep It Simple. Boring code is
          maintainable code.
        </li>
        <li>
          <strong>YAGNI.</strong> You Aren't Gonna Need It. Do not
          build for an imagined future. Build for today, refactor
          tomorrow.
        </li>
        <li>
          <strong>The boy scout rule.</strong> Leave the file a little
          cleaner than you found it.
        </li>
      </ul>

      <h2>The safe refactor loop</h2>
      <ol>
        <li>Make sure tests cover the area. If not, add a few first.</li>
        <li>Make a small change.</li>
        <li>Run the tests.</li>
        <li>Commit.</li>
        <li>Repeat.</li>
      </ol>
      <Callout kind="tip">
        Tiny commits are not embarrassing. They are a refactoring
        superpower. If something breaks, you can revert the smallest
        possible step.
      </Callout>

      <h2>Refactoring with AI</h2>
      <p>
        AI tools are very good at suggesting renames, extracting
        functions, and turning long chains into clean ones. Use them.
        Just review the output line by line. AI sometimes silently
        changes behavior, especially around equality, async, and edge
        cases.
      </p>

      <h2>When NOT to refactor</h2>
      <ul>
        <li>Right before a release.</li>
        <li>In code you do not understand yet.</li>
        <li>In code that nobody touches and that works fine.</li>
        <li>Without tests in code that ships to many users.</li>
      </ul>

      <Callout kind="note">
        The deepest refactoring skill is knowing when not to do it.
        Senior engineers leave small ugliness alone if it is stable and
        nobody touches it.
      </Callout>
    </Page>
  )
}
