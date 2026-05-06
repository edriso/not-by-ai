import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Callout from '../components/Callout'
import { navGroups } from '../data/nav'

export default function Home() {
  return (
    <Page
      path="/"
      title="Welcome to Not By AI"
      intro={
        <>
          A junior friendly learning home for MERN frontend developers.
          The plan is simple. You stop here, you read, you practice, and you
          walk into your next interview ready for the way the job actually
          works in 2026.
        </>
      }
    >
      <h2>What is this?</h2>
      <p>
        This is a single place that covers everything a JavaScript and
        TypeScript developer needs in order to build real apps and pass
        modern interviews. It is built around a simple idea. AI tools are
        very good at writing code, so the people who get hired are the
        people who understand <strong>concepts</strong>, make good
        <strong> decisions</strong>, and explain their thinking clearly.
      </p>

      <h2>Who is it for?</h2>
      <ul>
        <li>Junior MERN developers who want to level up.</li>
        <li>Self taught developers who want a clear map of what to learn.</li>
        <li>People preparing for code pairing interviews where AI tools are allowed.</li>
        <li>Anyone who wants to write better React, Node, and MongoDB code.</li>
      </ul>

      <Callout kind="tip">
        You do not need to read this in order. Pick a topic you are weak in
        and start there. Each page links to the next, so you can also walk
        through it like a course.
      </Callout>

      <h2>How to use this site</h2>
      <ol>
        <li>
          <strong>Read the page.</strong> Every section uses simple words
          and short examples. No big walls of text.
        </li>
        <li>
          <strong>Type the code yourself.</strong> Do not copy and paste.
          Typing forces your brain to slow down and notice details.
        </li>
        <li>
          <strong>Explain it out loud.</strong> If you can teach it in plain
          words, you understand it. If you cannot, read again.
        </li>
        <li>
          <strong>Build something small with it.</strong> A tiny demo beats
          a long video every time.
        </li>
      </ol>

      <h2>Why the name</h2>
      <p>
        AI can write a function. AI can pass a leetcode test. What AI
        cannot do for you is make a good design decision under pressure,
        notice that the schema is wrong, push back on a bad ticket, or
        explain a tradeoff to a teammate. Those are the things that get you
        hired and promoted. This site is about those things.
      </p>

      <h2>Browse all topics</h2>
      {navGroups
        .filter((g) => g.title !== 'Start here')
        .map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <div className="card-grid">
              {group.items.map((item) => (
                <Link key={item.path} to={item.path} className="card">
                  <p className="card-title">{item.title}</p>
                  <p className="card-blurb">{item.blurb}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}

      <h2>Suggested order</h2>
      <p>If you do not know where to start, follow this path:</p>
      <ol>
        <li>
          <Link to="/ai-in-interviews">AI in Interviews</Link> so you know
          the rules of the new game.
        </li>
        <li>
          <Link to="/javascript">JavaScript Essentials</Link> and
          {' '}
          <Link to="/typescript">TypeScript Essentials</Link> for the
          language fundamentals.
        </li>
        <li>
          <Link to="/react">React Mastery</Link>, then
          {' '}
          <Link to="/node">Node and Express</Link>, then
          {' '}
          <Link to="/mongodb">MongoDB</Link> for the stack.
        </li>
        <li>
          <Link to="/design-patterns">Design Patterns</Link>,
          {' '}
          <Link to="/refactoring">Refactoring</Link>, and
          {' '}
          <Link to="/software-design">Software Design</Link> for the craft
          interviewers love to discuss.
        </li>
        <li>
          <Link to="/database-tuning">Database Tuning</Link> and
          {' '}
          <Link to="/best-practices">Best Practices</Link> for what
          separates a junior from a mid.
        </li>
        <li>
          <Link to="/interview-prep">Interview Prep</Link> for the final
          push.
        </li>
      </ol>

      <Callout kind="note">
        Each page has a previous and next link at the bottom, so you can
        walk through everything in order without losing your place.
      </Callout>
    </Page>
  )
}
