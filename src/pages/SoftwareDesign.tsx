import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function SoftwareDesign() {
  return (
    <Page
      path="/software-design"
      title="Software Design"
      intro="Software design is the art of arranging code so that change is cheap. It is mostly about deciding where things live, what depends on what, and what each piece is allowed to know."
    >
      <h2>The two questions of design</h2>
      <ol>
        <li>What does each piece do?</li>
        <li>Who is allowed to talk to whom?</li>
      </ol>
      <p>
        If you can answer those two questions clearly, your code is
        well designed. If you cannot, no pattern will save it.
      </p>

      <h2>SOLID</h2>
      <p>
        Five principles that come up in every senior interview. They
        were written for OOP, but the spirit applies to any code.
      </p>

      <h3>S - Single Responsibility</h3>
      <p>
        A module should have one reason to change. If a file is touched
        by both the design team and the database team, it is doing too
        much.
      </p>

      <h3>O - Open / Closed</h3>
      <p>
        Code should be open to extension and closed to modification.
        Adding a new payment method should not force you to edit every
        existing payment method.
      </p>

      <h3>L - Liskov Substitution</h3>
      <p>
        A subtype should work anywhere the parent type works. If
        replacing a Bird with a Penguin breaks <code>fly()</code>, your
        types lie.
      </p>

      <h3>I - Interface Segregation</h3>
      <p>
        Many small interfaces are better than one big one. Do not force
        a component to implement methods it does not use.
      </p>

      <h3>D - Dependency Inversion</h3>
      <p>
        High level code should not depend on low level details. Both
        should depend on abstractions. In React this looks like passing
        a service through context or a custom hook, instead of calling
        <code> fetch</code> directly inside a component.
      </p>

      <Callout kind="tip">
        The shortest version: keep things small and focused, and depend
        on shapes (interfaces and types) instead of concrete code.
      </Callout>

      <h2>Cohesion and coupling</h2>
      <ul>
        <li>
          <strong>Cohesion.</strong> How related the things inside one
          file or module are. High cohesion is good.
        </li>
        <li>
          <strong>Coupling.</strong> How much one piece depends on the
          internals of another. Low coupling is good.
        </li>
      </ul>
      <p>The goal is high cohesion inside, low coupling outside.</p>

      <h2>Layers</h2>
      <p>
        Most apps benefit from clear layers. Each layer only knows
        about layers below it.
      </p>
      <ol>
        <li><strong>UI / routes.</strong> Take input, return output. No business rules.</li>
        <li><strong>Services.</strong> The business rules. The interesting part.</li>
        <li><strong>Repositories / data access.</strong> Talk to the database or external API.</li>
      </ol>

      <Compare
        badLabel="Mixed layers"
        goodLabel="Clean layers"
        bad={
          <pre>
            <code>{`// route handler that does everything
app.post('/orders', async (req, res) => {
  const items = req.body.items
  const total = items.reduce((s, i) => s + i.price, 0)
  if (total > 1000) /* discount logic */
  await db.collection('orders').insertOne({ items, total })
  await sendgrid.send(/* email */)
  res.json({ ok: true })
})`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`// route -> service -> repository
app.post('/orders', wrap(async (req, res) => {
  const order = await orderService.placeOrder(req.user, req.body)
  res.status(201).json(order)
}))

// orderService.placeOrder calculates totals,
// applies rules, then calls orderRepository.save
// and emailService.notify.`}</code>
          </pre>
        }
      />

      <h2>Domain Driven Design (the easy bits)</h2>
      <p>
        You do not need full DDD to ship great apps. But two ideas are
        gold.
      </p>
      <ul>
        <li>
          <strong>Ubiquitous language.</strong> The names in code match
          the names the business uses. If the team says "subscription",
          do not call it "userPlanRecord" in code.
        </li>
        <li>
          <strong>Bounded context.</strong> A part of the system that
          owns its own meaning of words. "Order" might mean different
          things in checkout and in shipping. Two contexts, two
          modules.
        </li>
      </ul>

      <h2>Clean architecture (in plain words)</h2>
      <p>
        Think of three rings.
      </p>
      <ol>
        <li>
          <strong>Inside:</strong> the business rules. Pure functions
          and types, no frameworks.
        </li>
        <li>
          <strong>Middle:</strong> use cases that orchestrate the
          rules.
        </li>
        <li>
          <strong>Outside:</strong> Express, React, the database, the
          email provider. The world.
        </li>
      </ol>
      <p>
        Dependencies point inward. The inside ring does not know that
        Express or Mongo exist. You can swap the outside without
        touching the rules.
      </p>
      <Callout kind="warn">
        For small apps this is overkill. Start with two layers (UI and
        a service module). Grow more layers only when complexity
        forces it.
      </Callout>

      <h2>Pure functions</h2>
      <p>
        A pure function only depends on its arguments and only returns
        a value. No side effects. They are the easiest code to test,
        reason about, and reuse. Lean toward writing them whenever you
        can.
      </p>

      <h2>Composition over inheritance</h2>
      <p>
        Inheritance ties classes together forever. Composition (passing
        in a piece of behavior) keeps things loose. In modern
        JavaScript, this means small functions and hooks rather than
        deep class trees.
      </p>

      <h2>Frontend architecture for MERN</h2>
      <p>
        A practical layout for a React app:
      </p>
      <pre>
        <code>{`src/
  app/         (router, providers, global setup)
  pages/       (one folder per route)
  features/    (feature folders that own their state and UI)
  shared/
    components/  (Button, Modal, Input)
    hooks/       (useDebounce, useLocalStorage)
    lib/         (api client, formatters)
    types/
  styles/`}</code>
      </pre>

      <h2>Backend architecture for MERN</h2>
      <pre>
        <code>{`src/
  config/        (env, constants)
  modules/
    users/
      user.routes.ts
      user.service.ts
      user.repo.ts
      user.schema.ts
  middleware/
  lib/           (db, logger, error)
  app.ts
  server.ts`}</code>
      </pre>

      <h2>Tradeoffs to talk about in interviews</h2>
      <ul>
        <li>
          <strong>SQL vs NoSQL.</strong> SQL gives you relations and
          transactions. NoSQL gives you flexibility and scale for
          document shaped data.
        </li>
        <li>
          <strong>Monolith vs microservices.</strong> Start with a
          monolith. Split only when team or scale forces it.
        </li>
        <li>
          <strong>SSR vs CSR.</strong> Server rendering is faster on
          first load and better for SEO. Client rendering is simpler
          and great for app like screens.
        </li>
        <li>
          <strong>Sync vs async.</strong> Use queues for slow work.
          Keep HTTP responses fast.
        </li>
        <li>
          <strong>Strong consistency vs eventual.</strong> Banking
          needs strong. Most app features are fine with eventual.
        </li>
      </ul>

      <Callout kind="note">
        Senior engineers do not give one right answer to design
        questions. They list tradeoffs and pick one based on the
        constraints. Practice that.
      </Callout>
    </Page>
  )
}
