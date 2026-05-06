import Page from '../components/Page'
import Callout from '../components/Callout'
import { Link } from 'react-router-dom'

export default function InterviewPrep() {
  return (
    <Page
      path="/interview-prep"
      title="Interview Prep"
      intro="A practical guide to landing your next role. Mock questions, behavioral answers, system design walkthroughs, and salary advice that actually works in 2026."
    >
      <h2>The modern frontend interview loop</h2>
      <p>
        A typical loop for a MERN frontend role looks like this:
      </p>
      <ol>
        <li><strong>Recruiter call.</strong> 20 to 30 minutes. Background, motivation, salary range.</li>
        <li><strong>Technical screen.</strong> A coding task, sometimes with AI tools allowed.</li>
        <li><strong>Take home.</strong> A small project or extension of the screen. Less common now.</li>
        <li><strong>Onsite (or remote loop).</strong> Two to four rounds: live coding, system design, behavioral, sometimes a debugging round.</li>
        <li><strong>Hiring manager + offer.</strong> Vibes, scope, salary.</li>
      </ol>
      <Callout kind="tip">
        Read more about the live coding part on the{' '}
        <Link to="/ai-in-interviews">AI in Interviews</Link> page. It
        has become the most important screen in many companies.
      </Callout>

      <h2>How to study (the 80 / 20 plan)</h2>
      <ol>
        <li>
          Build one real project end to end. MERN. Auth, CRUD, a
          deployed URL, a clean README. This is your story.
        </li>
        <li>
          Solve 30 to 50 small problems on platforms like LeetCode or
          Codewars. Focus on arrays, strings, hashmaps, two pointers,
          and tree / graph basics.
        </li>
        <li>
          Read this site cover to cover. Reread the topics where you
          freeze.
        </li>
        <li>
          Practice talking out loud. Record yourself solving a
          problem. Watch it back.
        </li>
        <li>
          Do mock interviews. Pramp, Interviewing.io, or a friend.
        </li>
      </ol>

      <h2>JavaScript questions you should be ready for</h2>
      <ul>
        <li>What is a closure? Show a small example.</li>
        <li>Explain the event loop. What runs first, microtasks or macrotasks?</li>
        <li>What is the difference between <code>==</code> and <code>===</code>?</li>
        <li>What is hoisting? Why do <code>let</code> and <code>const</code> behave differently from <code>var</code>?</li>
        <li>Explain <code>this</code>. Show how it changes with arrow functions.</li>
        <li>What are <code>Promise.all</code>, <code>allSettled</code>, <code>race</code>, and <code>any</code>?</li>
        <li>How do you debounce a function? How is it different from throttle?</li>
        <li>How does prototypal inheritance work? Show a simple chain.</li>
        <li>What does <code>async / await</code> compile to under the hood (a generator over promises)?</li>
        <li>What is the difference between deep and shallow copy? When does each matter?</li>
      </ul>

      <h2>TypeScript questions</h2>
      <ul>
        <li>
          When do you use <code>type</code> vs <code>interface</code>?
        </li>
        <li>What is a discriminated union? Why is it useful?</li>
        <li>What does <code>keyof</code> do? Show an example.</li>
        <li>Difference between <code>unknown</code> and <code>any</code>?</li>
        <li>How do generics work? Write a generic <code>identity</code> function.</li>
        <li>Show a custom type guard and explain when you would use it.</li>
      </ul>

      <h2>React questions</h2>
      <ul>
        <li>What problem do hooks solve?</li>
        <li>Why does React render? Why might it render too often?</li>
        <li>When should you use <code>useMemo</code> and <code>useCallback</code>? When should you not?</li>
        <li>What is the difference between controlled and uncontrolled inputs?</li>
        <li>How do you avoid prop drilling? When is context the wrong tool?</li>
        <li>What is the rules of hooks rule? Why does it exist?</li>
        <li>How does Suspense work? What are server components in one sentence?</li>
        <li>How do you fetch data in modern React? Walk through TanStack Query.</li>
      </ul>

      <h2>Node and Express questions</h2>
      <ul>
        <li>What is the event loop in Node? How is it different from the browser?</li>
        <li>What is middleware? Walk through a request that goes through three middlewares.</li>
        <li>Why do you need an error handling middleware? How does it work?</li>
        <li>How do you keep secrets out of git?</li>
        <li>How would you protect an API from brute force on login?</li>
        <li>How do you deal with CPU heavy work in Node?</li>
      </ul>

      <h2>MongoDB questions</h2>
      <ul>
        <li>When do you embed vs reference?</li>
        <li>How do you make sure a query is fast? Walk through indexes and explain.</li>
        <li>Walk through an aggregation pipeline that does grouping and sorting.</li>
        <li>How do transactions work in Mongo? When do you need one?</li>
        <li>What is the N+1 problem and how do you fix it?</li>
      </ul>

      <h2>System design (junior version)</h2>
      <p>
        Even at junior level, expect a small design question. You are
        not building Twitter. You might be asked: "design the data
        model and API for a blog with comments and likes". Use this
        order:
      </p>
      <ol>
        <li>
          <strong>Clarify.</strong> Ask about scope, scale, and what
          must be supported. Do not start drawing.
        </li>
        <li>
          <strong>List the entities.</strong> Users, Posts, Comments.
          Pick fields and relationships.
        </li>
        <li>
          <strong>Sketch the API.</strong> A handful of endpoints with
          methods and shapes.
        </li>
        <li>
          <strong>Talk about indexes.</strong> What do users filter on
          most?
        </li>
        <li>
          <strong>Talk about edge cases.</strong> Soft delete, pagination,
          permissions.
        </li>
        <li>
          <strong>Talk about scale once.</strong> How would caching or
          read replicas help if traffic grew 10x?
        </li>
      </ol>

      <h2>Behavioral questions (the STAR method)</h2>
      <p>
        Every behavioral question is asking the same thing: tell me a
        story about you doing something. Use STAR.
      </p>
      <ul>
        <li><strong>Situation.</strong> Set the scene briefly.</li>
        <li><strong>Task.</strong> What were you trying to do?</li>
        <li><strong>Action.</strong> What did you actually do? This is the longest part.</li>
        <li><strong>Result.</strong> What happened? Numbers if possible.</li>
      </ul>

      <h3>Have stories ready for these</h3>
      <ul>
        <li>A bug that took you a long time to find.</li>
        <li>A disagreement with a teammate.</li>
        <li>Something you shipped that you are proud of.</li>
        <li>A time you missed a deadline. What did you learn?</li>
        <li>A time you said no to a request.</li>
        <li>A time you helped a teammate.</li>
        <li>A time you had to learn something new very fast.</li>
      </ul>

      <Callout kind="warn">
        Do not use the same story for every question. Have at least
        five real stories from real projects, even small ones. Personal
        side projects count.
      </Callout>

      <h2>Questions you should ask the interviewer</h2>
      <ul>
        <li>What does a great first 90 days look like for this role?</li>
        <li>What does a bad week look like on this team?</li>
        <li>How does the team handle code review and ship work?</li>
        <li>Where will I have the most impact?</li>
        <li>How is performance reviewed?</li>
        <li>What is one thing you would change about the team?</li>
      </ul>

      <h2>Salary and offers</h2>
      <ul>
        <li>
          <strong>Do not say a number first if you can avoid it.</strong>{' '}
          Ask for their range. If pushed, give a wide one based on
          research.
        </li>
        <li>
          <strong>Negotiate.</strong> Companies expect it. The worst
          they say is no.
        </li>
        <li>
          <strong>Know your full package.</strong> Salary, bonus,
          equity, benefits, learning budget, time off.
        </li>
        <li>
          <strong>Have another offer if you can.</strong> Even an
          ongoing process at another company increases your leverage.
        </li>
        <li>
          <strong>Get the offer in writing</strong> before you resign
          anywhere.
        </li>
      </ul>

      <h2>The day of the interview</h2>
      <ol>
        <li>Sleep enough. Tired is worse than under prepared.</li>
        <li>Test your camera, mic, and internet 30 minutes before.</li>
        <li>Have water. Have paper and pen.</li>
        <li>Close every distracting app and tab.</li>
        <li>If you blank, say so. "Let me think for a moment" is a complete sentence.</li>
        <li>Smile. Be the person they want to work with.</li>
      </ol>

      <Callout kind="note">
        Most rejections are not about being bad. They are about fit,
        timing, and the other candidates that day. Keep applying. Keep
        practicing. The right offer is a numbers game.
      </Callout>

      <h2>Final advice</h2>
      <p>
        The candidates who get hired are not the ones who know
        everything. They are the ones who think clearly, speak
        clearly, and stay calm when they do not know. You have already
        done the hard part by reading this far. Now go book the next
        interview.
      </p>
    </Page>
  )
}
