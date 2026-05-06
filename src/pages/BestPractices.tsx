import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function BestPractices() {
  return (
    <Page
      path="/best-practices"
      title="Best Practices"
      intro="The small habits that separate a junior from a mid level engineer. None of them are hard. They just have to be done every day."
    >
      <h2>Naming</h2>
      <p>
        Good names are the cheapest documentation. Spend a minute on
        them every time.
      </p>
      <ul>
        <li>Use full words, not abbreviations.</li>
        <li>Functions should be verbs: <code>fetchUser</code>, <code>computeTotal</code>.</li>
        <li>Booleans should read true / false: <code>isActive</code>, <code>hasAccess</code>, <code>canEdit</code>.</li>
        <li>Avoid generic names like <code>data</code>, <code>info</code>, <code>handle</code> when you can be more specific.</li>
        <li>Consistent vocabulary: pick <code>fetch</code> or <code>load</code> and stick with it across the app.</li>
      </ul>

      <Compare
        bad={
          <pre>
            <code>{`function h(d) {
  const arr = d.filter((x) => x.s === 'a')
  return arr.map((x) => x.v)
}`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`function activeUserNames(users) {
  return users
    .filter((u) => u.status === 'active')
    .map((u) => u.name)
}`}</code>
          </pre>
        }
      />

      <h2>Functions</h2>
      <ul>
        <li>Do one thing. If you say "and" to describe it, split it.</li>
        <li>Keep them short. About one screen.</li>
        <li>Few parameters. Use an options object past three or four.</li>
        <li>Avoid flag arguments. <code>render(true)</code> tells you nothing. Use two functions or a typed enum.</li>
        <li>Return one type when you can. <code>User | null</code> is fine. <code>User | string | undefined | false</code> is a mess.</li>
      </ul>

      <h2>Comments</h2>
      <p>
        Write comments for the <strong>why</strong>, not the{' '}
        <strong>what</strong>. The code already shows what. Save
        comments for non obvious decisions, hidden constraints, or
        weird workarounds.
      </p>

      <Compare
        badLabel="Tells what (useless)"
        goodLabel="Tells why (useful)"
        bad={
          <pre>
            <code>{`// add 1 to count
count += 1`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`// We round up because the API rejects fractional minutes.
count = Math.ceil(count)`}</code>
          </pre>
        }
      />

      <h2>Error handling</h2>
      <ul>
        <li>Throw real Error objects with a useful message.</li>
        <li>Catch only where you can do something about it.</li>
        <li>Never swallow errors. <code>catch (e) {`{}`}</code> is a bug magnet.</li>
        <li>Log with context: user id, request id, what was being done.</li>
        <li>Show users a friendly message, log the technical one.</li>
      </ul>

      <h2>Testing</h2>
      <p>
        Tests are not a tax. They are a way to change code without
        fear. Aim for a small set of tests that cover behavior, not
        implementation.
      </p>
      <ul>
        <li>
          <strong>Unit tests</strong> for pure functions and tricky
          logic. Fast, no IO.
        </li>
        <li>
          <strong>Integration tests</strong> for routes and database
          interactions. Real DB, real Express.
        </li>
        <li>
          <strong>End to end tests</strong> for critical user journeys
          (sign up, checkout). Use Playwright. Keep them few.
        </li>
        <li>
          For React, use <strong>Testing Library</strong>. Test what
          users see, not internal state.
        </li>
      </ul>
      <Callout kind="tip">
        A good test reads like a story. "Given a logged in user, when
        they click save, then a toast appears." If your test is hard
        to read, the code probably is too.
      </Callout>

      <h2>Git habits</h2>
      <ul>
        <li>Small, focused commits. One topic per commit.</li>
        <li>Write the message in present tense: "add login form", not "added login form".</li>
        <li>The first line is a short summary. The body explains why.</li>
        <li>Pull requests should be small enough that a reviewer can read them in one sitting.</li>
        <li>Branch names that say what: <code>feat/order-cancel</code>, <code>fix/login-redirect</code>.</li>
      </ul>

      <h2>Code review</h2>
      <p>
        When you receive feedback:
      </p>
      <ul>
        <li>Do not take it personally. The code is not you.</li>
        <li>Ask "why" if you do not understand. It is a chance to learn.</li>
        <li>Push back politely if you disagree, with reasons.</li>
      </ul>
      <p>When you give feedback:</p>
      <ul>
        <li>Be kind. Comment on the code, not the person.</li>
        <li>Ask questions instead of giving orders. "What do you think about ..." opens a discussion.</li>
        <li>Distinguish nits ("optional") from blockers.</li>
        <li>Say what you like, not just what is wrong.</li>
      </ul>

      <h2>Accessibility (a11y)</h2>
      <p>
        Most accessibility wins are small things you do once and
        forget. They make your site better for everyone.
      </p>
      <ul>
        <li>Use real semantic HTML. <code>&lt;button&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;label&gt;</code>.</li>
        <li>Every input has a label. Every image has an alt (empty alt is fine for decoration).</li>
        <li>Keyboard works. Tab through the page. Anything you can click should be reachable and triggerable with Enter or Space.</li>
        <li>Visible focus rings. Do not <code>outline: none</code> without a replacement.</li>
        <li>Color contrast at least 4.5 to 1 for normal text.</li>
        <li>Respect <code>prefers-reduced-motion</code> for animations.</li>
        <li>Set a <code>lang</code> on the <code>html</code> tag. Set <code>dir</code> for Arabic, Hebrew, etc.</li>
      </ul>

      <h2>Frontend performance</h2>
      <ul>
        <li>
          <strong>Ship less JavaScript.</strong> The biggest single
          factor in load time.
        </li>
        <li>
          <strong>Code split by route.</strong> Users only download what
          they need.
        </li>
        <li>
          <strong>Optimize images.</strong> Modern formats (WebP, AVIF)
          and proper sizes.
        </li>
        <li>
          <strong>Lazy load below the fold.</strong> Images, iframes,
          heavy components.
        </li>
        <li>
          <strong>Virtualize long lists.</strong> Render only what is
          visible.
        </li>
        <li>
          <strong>Watch Core Web Vitals.</strong> LCP, INP, CLS. Use
          Lighthouse and real user monitoring.
        </li>
      </ul>

      <h2>Security basics</h2>
      <ul>
        <li>Never trust input from the client.</li>
        <li>Validate on the server even if you also validate on the client.</li>
        <li>Escape data before putting it in HTML.</li>
        <li>Do not put secrets in the frontend bundle.</li>
        <li>Keep dependencies updated. <code>npm audit</code> and Dependabot.</li>
        <li>Use HTTPS everywhere.</li>
      </ul>

      <h2>Working with AI tools</h2>
      <ul>
        <li>Treat AI like a fast junior coworker. Helpful, sometimes wrong.</li>
        <li>Read the diff line by line before accepting.</li>
        <li>Run the code. Run the tests.</li>
        <li>Give the AI types and constraints, not vague prompts.</li>
        <li>If the AI fights you on something obvious, you are right.</li>
      </ul>

      <Callout kind="note">
        The best practices are boring. That is the point. Boring code
        ships, scales, and gets you promoted.
      </Callout>
    </Page>
  )
}
