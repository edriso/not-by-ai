import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function MongoPage() {
  return (
    <Page
      path="/mongodb"
      title="MongoDB"
      intro="MongoDB is a document database. Each record is a JSON like document. The flexibility is great, but the same flexibility makes it easy to design a schema that hurts you later. This page covers the parts that matter."
    >
      <h2>Documents and collections</h2>
      <ul>
        <li>A <strong>document</strong> is one record, similar to a row.</li>
        <li>A <strong>collection</strong> is a group of documents, similar to a table.</li>
        <li>Each document has a unique <code>_id</code>.</li>
        <li>Documents in the same collection do not have to share fields, but in real apps they should.</li>
      </ul>

      <h2>Mongoose schema</h2>
      <p>
        Mongoose is the standard ODM for Node. It gives you schemas,
        validation, hooks, and population. Define schemas even though
        Mongo does not require them. Future you will thank present you.
      </p>
      <pre>
        <code>{`import { Schema, model } from 'mongoose'

const UserSchema = new Schema({
  name:     { type: String, required: true, trim: true, maxlength: 100 },
  email:    { type: String, required: true, unique: true, lowercase: true },
  role:     { type: String, enum: ['user', 'admin'], default: 'user' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true })

UserSchema.index({ email: 1 }, { unique: true })

export const User = model('User', UserSchema)`}</code>
      </pre>

      <h2>Schema design: embed vs reference</h2>
      <p>
        The biggest design decision in Mongo is when to put data inside
        another document, and when to store an id and look it up later.
      </p>

      <h3>Embed when</h3>
      <ul>
        <li>The child only makes sense with the parent (an order line item).</li>
        <li>You always read them together.</li>
        <li>The list does not grow without bound.</li>
      </ul>

      <h3>Reference when</h3>
      <ul>
        <li>The same data is shared by many parents (a user across many orders).</li>
        <li>The list grows over time and could become huge (comments on a post).</li>
        <li>You often need the data on its own.</li>
      </ul>

      <Compare
        badLabel="Bad: unbounded embedded array"
        goodLabel="Good: separate collection"
        bad={
          <pre>
            <code>{`// Post with all comments embedded
{
  _id: ...,
  title: '...',
  comments: [ /* could grow to 100k */ ]
}`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`// Post
{ _id: postId, title: '...' }

// Comment
{
  _id: ...,
  postId,
  authorId,
  text: '...'
}`}</code>
          </pre>
        }
      />

      <h2>Common queries</h2>
      <pre>
        <code>{`// find with filter, projection, sort, pagination
User.find(
  { isActive: true, role: 'user' },
  { name: 1, email: 1 }
)
  .sort({ createdAt: -1 })
  .skip(20)
  .limit(20)

// update by id
User.updateOne({ _id: id }, { $set: { name: 'New' } })

// upsert (insert if missing)
User.updateOne(
  { email },
  { $setOnInsert: { name } },
  { upsert: true }
)

// delete
User.deleteOne({ _id: id })`}</code>
      </pre>

      <h2>Useful update operators</h2>
      <ul>
        <li><code>$set</code> set a field.</li>
        <li><code>$unset</code> remove a field.</li>
        <li><code>$inc</code> change a number atomically.</li>
        <li><code>$push</code> add to an array.</li>
        <li><code>$pull</code> remove from an array by match.</li>
        <li><code>$addToSet</code> push only if not already there.</li>
      </ul>

      <Callout kind="tip">
        Use <code>$inc</code> for counters instead of read, modify, write.
        It is one atomic operation and safe under concurrency.
      </Callout>

      <h2>Indexes</h2>
      <p>
        Indexes make finding documents fast, the same way the index in a
        book lets you skip pages. Without an index, MongoDB scans every
        document. With one, it jumps straight there. The cost is space
        and slightly slower writes.
      </p>
      <pre>
        <code>{`// single field index
db.users.createIndex({ email: 1 }, { unique: true })

// compound index, order matters
db.orders.createIndex({ userId: 1, createdAt: -1 })

// text search
db.posts.createIndex({ title: 'text', body: 'text' })`}</code>
      </pre>

      <h3>The order rule</h3>
      <p>
        For a compound index, MongoDB can use it for queries that match
        from the left. <code>{`{ userId: 1, createdAt: -1 }`}</code>{' '}
        helps with <code>{`{ userId }`}</code> and{' '}
        <code>{`{ userId, createdAt }`}</code>, but not with{' '}
        <code>{`{ createdAt }`}</code> alone.
      </p>

      <h3>Always check your queries</h3>
      <p>
        Use <code>.explain()</code> to see if your query uses an index.
        Look for <code>IXSCAN</code> (good) instead of{' '}
        <code>COLLSCAN</code> (collection scan, bad on large data).
      </p>

      <h2>Aggregation pipeline</h2>
      <p>
        Aggregation is the way to do reports, joins, and grouping. You
        chain stages, and each stage transforms the documents.
      </p>
      <pre>
        <code>{`Order.aggregate([
  { $match: { status: 'paid' } },
  { $group: {
      _id: '$userId',
      total: { $sum: '$amount' },
      count: { $sum: 1 },
  } },
  { $sort: { total: -1 } },
  { $limit: 10 },
])`}</code>
      </pre>

      <h3>Stages worth knowing</h3>
      <ul>
        <li><code>$match</code> filter, like a WHERE clause.</li>
        <li><code>$project</code> shape the output.</li>
        <li><code>$group</code> group by something and aggregate.</li>
        <li><code>$sort</code>, <code>$limit</code>, <code>$skip</code> for ordering and paging.</li>
        <li><code>$lookup</code> join another collection.</li>
        <li><code>$unwind</code> turn an array into one doc per item.</li>
        <li><code>$addFields</code> add computed fields.</li>
      </ul>

      <Callout kind="warn">
        <code>$lookup</code> is convenient but slower than embedding.
        Use it for reports, not for every read.
      </Callout>

      <h2>Transactions</h2>
      <p>
        For multi document operations that must succeed or fail
        together, use a transaction. They work on replica sets and
        sharded clusters.
      </p>
      <pre>
        <code>{`const session = await mongoose.startSession()
try {
  await session.withTransaction(async () => {
    await Account.updateOne({ _id: from }, { $inc: { balance: -amount } }).session(session)
    await Account.updateOne({ _id: to   }, { $inc: { balance:  amount } }).session(session)
  })
} finally {
  session.endSession()
}`}</code>
      </pre>

      <h2>Pagination</h2>
      <Compare
        badLabel="skip / limit (slow on big data)"
        goodLabel="cursor based (fast)"
        bad={
          <pre>
            <code>{`// page 100 means scan and skip 99 * pageSize docs
Posts.find().sort({ createdAt: -1 }).skip(990).limit(10)`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`// pass the last item's createdAt as a cursor
Posts.find({ createdAt: { $lt: lastSeen } })
  .sort({ createdAt: -1 })
  .limit(10)`}</code>
          </pre>
        }
      />

      <h2>Common pitfalls</h2>
      <ul>
        <li>
          <strong>Unbounded arrays.</strong> An embedded array that grows
          forever will eventually break. Cap it or move it out.
        </li>
        <li>
          <strong>The N+1 problem.</strong> Looping over a list and
          firing one query per item. Use <code>$lookup</code> or load
          the related ids in one batch.
        </li>
        <li>
          <strong>No indexes on filter or sort fields.</strong> Slow
          queries that get worse as data grows.
        </li>
        <li>
          <strong>Storing UI state in the DB.</strong> Save what is
          true about the world, not what your screen looks like today.
        </li>
        <li>
          <strong>Large documents.</strong> The 16MB limit is a hint.
          Keep documents small and focused.
        </li>
      </ul>

      <Callout kind="note">
        Schema design is the most senior topic in Mongo. If you can talk
        about why you embedded one thing and referenced another, you
        sound like a mid level engineer in interviews.
      </Callout>
    </Page>
  )
}
