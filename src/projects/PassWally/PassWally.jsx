import { Title, BigLink, BackButton } from '../../design-system';
import Vault from '../../media/project-media/passwally/vault.png';
import Overview from '../../media/project-media/passwally/overview.png';

const PROTOTYPE_URL = 'https://www.figma.com/proto/QV5YCk99CBUdoDXLMZXbRR?node-id=16-19';

export default function PassWally() {
  return (
    <div className="page">
      <BackButton />
      <Title title="PassWally (2021)" />
      <div className="page-description">
        <p>A mobile prototype for PassWally, a password manager like 1Password designed for seniors. I designed it in Figma for people who may have trouble remembering their passwords, or who may not see why every account needs its own strong password.</p>
        <p>New users start with a short tutorial in plain language: why password security matters, how hackers guess passwords by brute force, and the simple math behind why longer passwords with uppercase letters, numbers, and special characters are much harder to crack.</p>
        <p>Saving a login works the way people already do it. Users can type it, speak it into the microphone, or write it on a paper note and scan the note with the camera. Large buttons and text, fingerprint login, folders for organizing accounts, and a plain-language warning when a saved password is easy to guess complete the experience.</p>
      </div>
      <a href={Vault} target="_blank" rel="noopener noreferrer" className="page-image-wrapper">
        <img src={Vault} alt="PassWally home screen showing saved login cards and folders, with a button for adding a new card." style={{ maxWidth: 350 }} />
      </a>
      <a href={Overview} target="_blank" rel="noopener noreferrer" className="page-image-wrapper">
        <img src={Overview} alt="The full PassWally prototype in Figma: about 80 connected phone screens covering onboarding, account setup, the tutorial, and login card flows." loading="lazy" />
      </a>
      <BigLink to={PROTOTYPE_URL} icon="fa-mobile" text="View Figma Prototype" />
    </div>
  );
}
