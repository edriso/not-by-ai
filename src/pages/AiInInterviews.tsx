import Page from '../components/Page'
import Callout from '../components/Callout'
import Compare from '../components/Compare'

export default function AiInInterviews() {
  return (
    <Page
      path="/ai-in-interviews"
      title="AI in Interviews"
      intro="The hiring game has changed. Many companies now expect you to use AI tools during the live coding part of the interview. The trick is not avoiding AI. The trick is showing that you stay in charge."
    >
      <h2>What changed</h2>
      <p>
        A few years ago a code pairing was about whether you could write a
        loop without panic. Today the interviewer has already seen your
        Github, and they know AI can write a loop in one second. So the
        questions changed. They now look at:
      </p>
      <ul>
        <li>How you read a problem and break it down.</li>
        <li>How you decide what to ask the AI and what to think yourself.</li>
        <li>How you review and trust or reject what the AI gives you.</li>
        <li>How you communicate your thinking out loud.</li>
        <li>How you reason about tradeoffs, not just write code.</li>
      </ul>

      <Callout kind="tip">
        The number one signal interviewers look for is this. Do you stay
        the driver, or does the AI become the driver and you become a
        copy paste robot?
      </Callout>

      <h2>The right way to use AI in a live interview</h2>
      <h3>1. Read the problem yourself first</h3>
      <p>
        Spend a real minute or two on the problem before you touch any
        tool. Restate it in your own words to the interviewer. Ask
        questions about edge cases. Do not let the AI shape your
        understanding before you have your own.
      </p>

      <h3>2. Plan in plain language</h3>
      <p>
        Before you write code, say what you are going to do. Three or four
        bullets is enough. The interviewer wants to hear your plan, not
        just see code appear on the screen.
      </p>

      <Compare
        bad={
          <p>
            "Let me ask the AI to do this." Then they paste the result and
            move on. The interviewer learned nothing about how you think.
          </p>
        }
        good={
          <p>
            "I will store users in a Map keyed by id, then loop the orders
            once and group them. That is O of n. I will ask the AI to fill
            in the boring boilerplate, then I will read it carefully."
          </p>
        }
      />

      <h3>3. Ask the AI for the boring parts, do the thinking yourself</h3>
      <p>
        Use AI for things like setting up a fetch wrapper, writing a
        regex, or generating a test scaffold. Do the core decisions
        yourself. If you do not know what good code looks like, you will
        not catch the bad code the AI gives you.
      </p>

      <h3>4. Read every line the AI writes</h3>
      <p>
        Out loud. Yes, really. Say what each line does. If you cannot
        explain a line, that is a red flag and you must rewrite it. This
        habit is what separates seniors from juniors when AI is involved.
      </p>

      <h3>5. Push back when the AI is wrong</h3>
      <p>
        AI tools confidently produce wrong code. They invent functions
        that do not exist. They forget edge cases. They use old syntax.
        When you spot something wrong, fix it and say what was wrong. The
        interviewer is watching for this exact moment.
      </p>

      <h2>What to practice before the interview</h2>
      <ul>
        <li>
          <strong>Reading code fast.</strong> Take random snippets and
          summarize what they do in one sentence.
        </li>
        <li>
          <strong>Spotting bugs.</strong> Run code in your head before you
          run it on the machine.
        </li>
        <li>
          <strong>Talking while coding.</strong> Most people freeze when
          they have to type and explain at the same time. Practice it on
          your own first.
        </li>
        <li>
          <strong>Prompting clearly.</strong> Be specific. Give the AI
          context, the input shape, the output shape, and the constraint
          you care about.
        </li>
      </ul>

      <h2>Bad prompts vs good prompts</h2>
      <Compare
        bad={
          <pre>
            <code>{`write me a function that groups orders`}</code>
          </pre>
        }
        good={
          <pre>
            <code>{`Write a TypeScript function groupOrdersByUser
that takes Order[] and returns
Record<string, Order[]>. Skip orders
where status is "cancelled". Keep the
original order inside each group.`}</code>
          </pre>
        }
      />

      <h2>Common mistakes that fail interviews</h2>
      <ul>
        <li>
          <strong>Silent typing.</strong> If you do not talk, they cannot
          score your thinking.
        </li>
        <li>
          <strong>Pasting without reading.</strong> If a bug is in the
          pasted code and you miss it, you fail the whole loop.
        </li>
        <li>
          <strong>Letting the AI decide the design.</strong> Pick the
          shape of the data and the function names yourself.
        </li>
        <li>
          <strong>No tests, no edge cases.</strong> After the happy path
          works, list edge cases out loud and handle two or three.
        </li>
        <li>
          <strong>No questions for the interviewer.</strong> Ask about
          input size, performance budget, and what should happen on bad
          input.
        </li>
      </ul>

      <h2>What to do when AI is not allowed</h2>
      <p>
        Some interviews still ban AI. Your prep does not change much. The
        same skills apply. Read the problem, plan in words, write
        carefully, talk through it. The only difference is that you have
        to type the boilerplate yourself, so practice doing that without
        looking up syntax. Knowing 80 percent of the standard array and
        object methods by heart will save you.
      </p>

      <h2>The pressure trap</h2>
      <p>
        A real warning. People assume AI makes work faster, so they
        promise more in less time, then they break under the pressure.
        Resist this. AI does not make hard problems easy. It makes typing
        faster. The thinking time is the same. Plan for it.
      </p>

      <Callout kind="warn">
        Do not commit to a deadline that assumes the AI will be perfect.
        It will not be. Always add time for reading, fixing, and testing
        the AI output.
      </Callout>

      <h2>A practice routine</h2>
      <ol>
        <li>Pick a small problem (an Easy or Medium leetcode style task).</li>
        <li>Set a 30 minute timer.</li>
        <li>
          Talk to a webcam or just out loud. Restate the problem, plan,
          code, test.
        </li>
        <li>
          Use AI as a junior coworker. Ask it to write small parts. Review
          its output. Reject what is wrong.
        </li>
        <li>Watch yourself back. Note where you went silent or panicked.</li>
        <li>Do this twice a week. After a month you will be a different candidate.</li>
      </ol>

      <Callout kind="tip">
        The goal is not to memorize tricks. The goal is to build the
        habit of staying calm, planning in words, and using AI as a tool,
        not a crutch.
      </Callout>
    </Page>
  )
}
