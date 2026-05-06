import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function DatabaseTuning() {
  return (
    <Page
      path="/database-tuning"
      title="Database Tuning"
      intro="When the database is slow, the whole app feels broken. The good news: most database problems are caused by a small number of mistakes that are easy to spot once you know what to look for."
    >
      <h2>The mental model</h2>
      <p>
        Databases are fast at one thing: jumping straight to a record
        you described well, using an index. They are slow at scanning
        every row and at making the network move data back and forth.
      </p>
      <p>Your job as a frontend developer talking to a database:</p>
      <ul>
        <li>Ask for the smallest set of rows you need.</li>
        <li>Make sure the database can find those rows quickly.</li>
        <li>Do not call the database in a loop.</li>
        <li>Cache the things that almost never change.</li>
      </ul>

      <h2>Indexes</h2>
      <p>
        An index is a sorted lookup structure on one or more fields.
        Without one, the database scans every row. With one, it goes
        straight to the right rows.
      </p>

      <h3>What to index</h3>
      <ul>
        <li>Fields you filter by often (<code>WHERE</code> in SQL, the filter object in Mongo).</li>
        <li>Fields you sort by often.</li>
        <li>Fields used to join other tables.</li>
        <li>Foreign keys, almost always.</li>
      </ul>

      <h3>What NOT to index</h3>
      <ul>
        <li>Fields you almost never filter on.</li>
        <li>Tables that are tiny and read into memory anyway.</li>
        <li>Fields that change very often if write speed matters.</li>
      </ul>

      <Callout kind="warn">
        Every index speeds up reads and slows down writes. Each insert,
        update, and delete must update every index. Add indexes with a
        purpose, not for fun.
      </Callout>

      <h3>Compound index order</h3>
      <p>
        Order matters. Put the field you filter on first. Then the
        field you sort or filter on second. A compound index on{' '}
        <code>{`{ userId, createdAt }`}</code> helps queries that filter
        by <code>userId</code> alone or by both, but not by{' '}
        <code>createdAt</code> alone.
      </p>

      <h2>Read the query plan</h2>
      <p>
        Every database has a "show me what you would do" command.
      </p>
      <ul>
        <li>SQL: <code>EXPLAIN ANALYZE</code> in Postgres, <code>EXPLAIN</code> in MySQL.</li>
        <li>MongoDB: <code>.explain('executionStats')</code>.</li>
      </ul>
      <p>What to look for:</p>
      <ul>
        <li>
          <strong>Seq scan / coll scan.</strong> The database read
          everything. Bad on large data.
        </li>
        <li>
          <strong>Index scan / IXSCAN.</strong> It used an index. Good.
        </li>
        <li>
          <strong>Rows examined vs returned.</strong> Examining 100k
          rows to return 10 means a missing or wrong index.
        </li>
        <li>
          <strong>Sort outside the index.</strong> Slow on large sets.
          A compound index can fix this.
        </li>
      </ul>

      <h2>The N+1 problem</h2>
      <p>
        The number one performance bug in real apps. You fetch a list,
        then loop and fetch one extra thing per item. 1 + N queries.
      </p>
      <Compare
        bad={
          <pre>
            <code>{`const orders = await Order.find()
for (const order of orders) {
  order.user = await User.findById(order.userId) // N queries
}`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`const orders = await Order.find()
const userIds = orders.map((o) => o.userId)
const users = await User.find({ _id: { $in: userIds } })
const map = new Map(users.map((u) => [u.id, u]))
for (const order of orders) {
  order.user = map.get(order.userId)
}`}</code>
          </pre>
        }
      />
      <p>
        In Mongoose use <code>.populate()</code>. In SQL use a JOIN or
        a tool like Prisma's <code>include</code>. In GraphQL use
        DataLoader.
      </p>

      <h2>Pagination that scales</h2>
      <ul>
        <li>
          <strong>Offset / limit</strong> is fine for the first few
          pages. It becomes slow on big tables because the database
          has to count past the skipped rows.
        </li>
        <li>
          <strong>Cursor / keyset pagination</strong> uses the last
          item's id or timestamp as the bookmark. Fast at any depth.
        </li>
      </ul>

      <h2>Projection (only the fields you need)</h2>
      <p>
        Sending the whole row across the network is wasteful, and it
        bloats your client. Always project what you actually use.
      </p>
      <pre>
        <code>{`// Bad: every field, including big ones
User.find({ role: 'admin' })

// Good: only what the screen needs
User.find({ role: 'admin' }, { name: 1, email: 1 })`}</code>
      </pre>

      <h2>Connection pooling</h2>
      <p>
        Opening a new connection per request is slow. Use a connection
        pool. Most ORMs and drivers do this for you. The danger is
        running out of connections under load. Set a pool size that
        matches your traffic.
      </p>

      <h2>Caching layers</h2>
      <ol>
        <li>
          <strong>HTTP caching.</strong> The browser keeps responses
          for you. Use <code>Cache-Control</code> headers.
        </li>
        <li>
          <strong>CDN.</strong> Cached at the edge, close to the user.
          Use it for static and read mostly assets.
        </li>
        <li>
          <strong>Application cache (Redis, Memcached).</strong> For
          values used often by the server. Set a TTL. Always plan for
          cache misses.
        </li>
        <li>
          <strong>Database cache.</strong> The query planner already
          caches plans. The OS caches recently read pages. Free wins.
        </li>
        <li>
          <strong>Client cache (TanStack Query).</strong> So the
          browser does not re fetch what it already has.
        </li>
      </ol>

      <Callout kind="warn">
        Caching is the most fun way to introduce bugs. The two hardest
        problems are still cache invalidation and naming things. Be
        careful with TTLs and stale data.
      </Callout>

      <h2>Denormalization</h2>
      <p>
        Sometimes you copy data into another place to avoid expensive
        joins. Example: store a <code>commentCount</code> on the post
        document so you do not have to count comments every read.
      </p>
      <ul>
        <li>Pro: very fast reads.</li>
        <li>Con: you must remember to update the copy on write.</li>
      </ul>

      <h2>Common slow query causes</h2>
      <ul>
        <li>
          <strong>Missing index</strong> on a field you filter or sort.
        </li>
        <li>
          <strong>Wrong index order</strong> for the query shape.
        </li>
        <li>
          <strong>Filtering on a function</strong> like{' '}
          <code>LOWER(email) = ...</code>. The index cannot help.
          Store the lowercased value or use an expression index.
        </li>
        <li>
          <strong>Selecting too much</strong>. Big payloads slow the
          network.
        </li>
        <li>
          <strong>Doing work in a loop</strong> instead of a single
          query.
        </li>
        <li>
          <strong>Large transactions</strong> that hold locks too long.
        </li>
      </ul>

      <h2>Quick wins checklist</h2>
      <ol>
        <li>Find the slowest queries (use the database's slow log).</li>
        <li>Run <code>EXPLAIN</code>. Look for full scans.</li>
        <li>Add or fix the index.</li>
        <li>Project only the fields you need.</li>
        <li>Replace loops with batch queries.</li>
        <li>Cache results that are expensive and stable.</li>
        <li>Re measure. Repeat with the next slow query.</li>
      </ol>

      <Callout kind="note">
        Performance work is detective work. Always measure before and
        after. Trust numbers, not feelings, and never optimize a part
        of the system you have not measured.
      </Callout>
    </Page>
  )
}
