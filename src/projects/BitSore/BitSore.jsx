import { Title, BigLink, BackButton } from '../../design-system';
import Homepage from '../../media/project-media/bitsore/homepage.png';
import Overview from '../../media/project-media/bitsore/overview.png';

const PROTOTYPE_URL =
  'https://www.figma.com/proto/HHnEkFv6Iljw83BI9hRxW6/BitSore--Draft-4-?node-id=1-2&starting-point-node-id=1%3A2&scaling=min-zoom';

export default function BitSore() {
  return (
    <div className="page">
      <BackButton />
      <Title title="BitSore (2020)" />
      <div className="page-description">
        <p>A web prototype for BitSore, a symptom tracker I designed in Figma. By the time people see their doctor for a checkup, they've often forgotten the recurring headaches, back pain, or other ongoing issues they had in the months before, so those problems never get addressed. BitSore makes it easy to record symptoms as they happen, so nothing is forgotten at the appointment.</p>
        <p>Users log a symptom by choosing where it hurts on a body map or picking from suggested symptoms, then record the date, time, pain level, and any custom fields they care about, like hours of sleep before a headache. Daily email reminders link straight to the log screen, so logging becomes a habit.</p>
        <p>Before an appointment, the history table and charts show what has been happening and how often, so users can spot patterns and bring a complete picture to their doctor. The prototype includes desktop and mobile layouts, plus getting-started help pages.</p>
      </div>
      <a href={Homepage} target="_blank" rel="noopener noreferrer" className="page-image-wrapper">
        <img src={Homepage} alt="BitSore landing page with the headline &quot;keep track of your symptoms&quot;, sign up and login buttons, feature summaries for logging, history, and charts, and user testimonials." />
      </a>
      <a href={Overview} target="_blank" rel="noopener noreferrer" className="page-image-wrapper">
        <img src={Overview} alt="The full BitSore prototype in Figma: dozens of desktop screens for signup, logging, history, charts, and getting-started help pages." loading="lazy" />
      </a>
      <BigLink to={PROTOTYPE_URL} icon="fa-laptop" text="View Figma Prototype" />
    </div>
  );
}
