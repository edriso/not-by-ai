import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function ReactPage() {
  return (
    <Page
      path="/react"
      title="React Mastery"
      intro="React is a small core idea (UI is a function of state) wrapped in a lot of folklore. This page focuses on the parts you actually use every day, plus the parts interviewers love to ask about."
    >
      <h2>How React thinks</h2>
      <p>
        Your component is a function. It takes props and returns JSX.
        React calls your function whenever something changes, gets a new
        tree of elements, and updates only the parts of the DOM that
        differ. Two ideas matter:
      </p>
      <ul>
        <li>
          <strong>State is the source of truth.</strong> The UI is a
          picture of the current state. Change state, the UI follows.
        </li>
        <li>
          <strong>Renders are pure.</strong> The same state should give
          the same UI. Side effects belong outside render.
        </li>
      </ul>

      <h2>useState</h2>
      <pre>
        <code>{`const [count, setCount] = useState(0)

// updater form when the new value depends on the old one
setCount((prev) => prev + 1)`}</code>
      </pre>
      <Callout kind="tip">
        Use the updater form whenever the new value depends on the old
        one. It avoids stale state bugs when several updates happen in a
        row.
      </Callout>

      <h2>useEffect</h2>
      <p>
        Run side effects after render. Subscribe to things, fetch data,
        sync to the DOM, listen to events. Always think about cleanup.
      </p>
      <pre>
        <code>{`useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000)
  return () => clearInterval(id)
}, [])`}</code>
      </pre>
      <Callout kind="warn">
        The dependency array is not optional in real apps. Missing deps
        cause stale closures. Use the eslint <code>react-hooks/exhaustive-deps</code>{' '}
        rule and trust it.
      </Callout>

      <h3>When NOT to use useEffect</h3>
      <ul>
        <li>To compute a value from props or state. Compute it inline or with <code>useMemo</code>.</li>
        <li>To update state when a prop changes. Lift state, or derive it.</li>
        <li>To handle a user event. Put that logic in the event handler.</li>
      </ul>

      <Compare
        badLabel="Effect that mirrors a prop"
        goodLabel="Just compute it"
        bad={
          <pre>
            <code>{`const [full, setFull] = useState('')
useEffect(() => {
  setFull(\`\${first} \${last}\`)
}, [first, last])`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`const full = \`\${first} \${last}\``}</code>
          </pre>
        }
      />

      <h2>Other core hooks</h2>
      <ul>
        <li>
          <code>useRef</code> for a value that must survive renders but
          should not trigger one. Also for getting a DOM node.
        </li>
        <li>
          <code>useMemo</code> to cache an expensive computed value.
        </li>
        <li>
          <code>useCallback</code> to keep a function reference stable
          (mostly when you pass it to a memoized child).
        </li>
        <li>
          <code>useReducer</code> when state has many fields that change
          together.
        </li>
        <li>
          <code>useContext</code> for values shared across many
          components, like theme or current user.
        </li>
        <li>
          <code>useId</code> for unique IDs that work on the server and
          the client.
        </li>
        <li>
          <code>useTransition</code> and <code>useDeferredValue</code> to
          keep the UI responsive during heavy work.
        </li>
      </ul>

      <h2>Lifting state up</h2>
      <p>
        When two components need the same state, move it to their nearest
        common parent and pass it down. This is the most common pattern
        in real React apps, and it is enough for most things. Reach for a
        global store only when many far apart components need the same
        data.
      </p>

      <h2>Lists and keys</h2>
      <pre>
        <code>{`{users.map((u) => (
  <UserCard key={u.id} user={u} />
))}`}</code>
      </pre>
      <Callout kind="bad">
        Do not use the array index as the key when items can be added,
        removed, or reordered. It causes wrong state to stick to the
        wrong item.
      </Callout>

      <h2>Controlled vs uncontrolled inputs</h2>
      <p>
        A controlled input gets its value from state. You read what the
        user types in <code>onChange</code> and write it back to state.
        An uncontrolled input keeps its own value in the DOM, and you
        read it with a ref when you need it (typically on submit).
      </p>
      <p>
        Default to controlled. Use uncontrolled for very simple forms or
        when integrating with a non React library.
      </p>

      <h2>Component patterns</h2>
      <h3>Composition over props soup</h3>
      <Compare
        badLabel="Too many flag props"
        goodLabel="Compose with children"
        bad={
          <pre>
            <code>{`<Card
  hasHeader
  hasFooter
  showCloseButton
  variant="bordered"
/>`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`<Card>
  <Card.Header>Title</Card.Header>
  <Card.Body>...</Card.Body>
  <Card.Footer>
    <Button onClick={close}>Close</Button>
  </Card.Footer>
</Card>`}</code>
          </pre>
        }
      />

      <h3>Custom hooks</h3>
      <p>
        Pull stateful logic out of a component into a function that
        starts with <code>use</code>. Two components can share the
        behavior without sharing rendering.
      </p>
      <pre>
        <code>{`function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : initial
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}`}</code>
      </pre>

      <h2>Performance basics</h2>
      <p>
        React is fast by default. Most "perf problems" are really one of
        these:
      </p>
      <ul>
        <li>State lives too high, so a tiny change re-renders a huge tree.</li>
        <li>You build a fresh object or array on every render and pass it as a prop.</li>
        <li>Lists with thousands of rows render all at once.</li>
      </ul>

      <p>The toolbox in order of value:</p>
      <ol>
        <li>
          <strong>Move state down.</strong> Keep state in the smallest
          component that needs it.
        </li>
        <li>
          <strong>Memoize the right things.</strong>{' '}
          <code>useMemo</code> for expensive values. <code>React.memo</code>{' '}
          for components that re-render with the same props.
          <code>useCallback</code> mainly for callbacks passed to
          memoized children.
        </li>
        <li>
          <strong>Virtualize long lists.</strong> Use a library that only
          renders visible rows.
        </li>
        <li>
          <strong>Code split.</strong> Lazy load big routes with{' '}
          <code>React.lazy</code> and <code>Suspense</code>.
        </li>
      </ol>

      <Callout kind="warn">
        Do not memo everything. Premature memoization makes code harder
        to read and rarely helps. Measure first with the React Profiler.
      </Callout>

      <h2>Forms (the modern way)</h2>
      <p>
        For tiny forms, plain state is fine. For real forms, use a
        library. Popular options are React Hook Form (small, fast,
        uncontrolled by default) and TanStack Form. Pair them with a
        validator like Zod or Valibot for shared frontend / backend
        validation.
      </p>

      <h2>Data fetching</h2>
      <p>
        For most apps, do not roll your own. Use TanStack Query (or
        SWR). You get caching, background refresh, retries, and
        deduplication for free.
      </p>
      <pre>
        <code>{`const { data, isLoading, error } = useQuery({
  queryKey: ['user', id],
  queryFn: () => fetchUser(id),
})`}</code>
      </pre>

      <h2>Routing</h2>
      <p>
        React Router is the default for SPAs. Next.js, Remix, and other
        frameworks have their own routing. Concepts to know:
      </p>
      <ul>
        <li>Nested routes with shared layouts.</li>
        <li>URL params and query strings.</li>
        <li>Loading and error UI per route.</li>
        <li>Code splitting per route.</li>
      </ul>

      <h2>Error boundaries</h2>
      <p>
        A render error in one part of the tree should not crash the
        whole app. Wrap risky areas in an error boundary so users see a
        friendly fallback.
      </p>

      <h2>Testing</h2>
      <ul>
        <li>
          Use <strong>React Testing Library</strong>. Test what users
          see, not internal state.
        </li>
        <li>
          Query by role and label. Use <code>getByRole('button', {'{'} name: /save/i {'}'})</code>{' '}
          rather than test ids when you can.
        </li>
        <li>
          Mock at the network layer with <strong>MSW</strong>. Do not
          mock fetch directly.
        </li>
      </ul>

      <h2>Modern React (2024 to 2026)</h2>
      <ul>
        <li>
          <strong>Server Components</strong> render on the server and
          stream HTML and data without shipping their JS to the client.
          Frameworks like Next.js use them as the default.
        </li>
        <li>
          <strong>Suspense</strong> lets you declare loading states with
          a single boundary instead of scattering <code>isLoading</code>{' '}
          flags.
        </li>
        <li>
          <strong>Actions</strong> let forms submit straight to async
          functions, with built in pending and error states.
        </li>
        <li>
          <strong>The React Compiler</strong> auto memoizes for you in
          many cases. You may not need <code>useMemo</code> as often.
        </li>
      </ul>

      <Callout kind="note">
        If an interviewer asks "what is React really doing?", say this.
        It builds a tree of elements from your components, compares it
        to the previous tree, and applies the smallest set of DOM
        changes. State changes trigger this loop.
      </Callout>
    </Page>
  )
}
