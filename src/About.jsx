import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCircleInfo,
  faBookOpen,
} from '@fortawesome/free-solid-svg-icons';

function About() {
  return (
    <div className="page-container">
      <header className="page-heading">
        <span className="eyebrow">About</span>
        <h1>About this project</h1>
        <p className="page-subtitle" lang="si">
          මෙම අඩවිය ගැන.
        </p>
      </header>
      <div className="about-grid">
        <section className="info-card">
          <h2>
            <FontAwesomeIcon icon={faCircleInfo} aria-hidden="true" />
            Disclaimer
          </h2>
          <ul>
            <li>
              This project has been initiated for non-commercial and educational
              use only.
            </li>
            <li>
              All the converters are based on the free converter provided by the
              School of Computing, University of Colombo, Sri Lanka.
            </li>
            <li>
              This site is for solving minor problems with the original
              converter.
            </li>
            <li>
              Helakuru is a brand name of Bhasha Lanka company. The ownership of
              that brand name stays with their authority. The reason for using
              that brand name is because it is very familiar with users for
              Singlish typing.
            </li>
            <li>
              Sinhala Unicode to FMAbhaya converter is based on{' '}
              <a
                href="https://projects.malinthe.com/converter/"
                target="_blank"
                rel="noopener noreferrer"
              >
                this
              </a>{' '}
              converter which is also based on UCSC converters.
            </li>
          </ul>
        </section>
        <section className="info-card info-card-si">
          <h2 lang="si">
            <FontAwesomeIcon icon={faBookOpen} aria-hidden="true" />
            වියාචනය
          </h2>
          <ul lang="si">
            <li>
              මෙම ව්‍යාපෘතිය මුළුමනින්ම අධ්‍යාපනික අරමුණු සහිතව සහ කිසිම ආකාරයක
              මූල්‍යමය ලාභයක් බලාපොරොත්තු නොවන ව්‍යාපෘතියකි.
            </li>
            <li>
              මෙම අඩවියේ එන සියළු පරිවර්ථක පාදක කරගෙන ඇත්තේ, කොළඹ විශ්වවිද්‍යාලයේ
              පරිගණක අංශය විසින් නොමිලේ ලබා දෙන එසැණ පරිවර්ථකයේ කේතයයි.
            </li>
            <li>
              කොළඹ විශ්වවිද්‍යාලය මඟින් ලබාදෙන පරිවර්ථකයේ යම් යම් අඩුලුහුඩුකම්
              මඟහැරවීම සඳහා මෙම පරිවර්ථකය නිර්මාණය කරන ලදි.
            </li>
            <li>
              "හෙළකුරු" යනු භාෂා ලංකා ආයතනයේ වෙළඳනාමයක් වේ, එහි සම්පූර්ණ
              හිමිකාරීත්වය අදාළ ආයතනයට හිමිය. එහි එන පරිවර්තන ක්‍රමය පමණක් මෙහි
              භාවිතා කර ඇත්තේ එම ක්‍රමය බොහෝ දෙනාට පහසු සහ හුරු පුරුදු බැවිනි.
            </li>
            <li>
              සිංහල යුනිකේත මඟින් අභය අකුරු මෝස්තරය වෙත පරිවර්තනය කරන පරිවර්ථකය{' '}
              <a
                href="https://projects.malinthe.com/converter/"
                target="_blank"
                rel="noopener noreferrer"
              >
                මෙහි
              </a>{' '}
              ඇති පරිවර්ථකය පාදක කරගෙන නිපදවා ඇත. (එම පරිවර්ථකය ද පාදක කරගෙන
              ඇත්තේ කොළඹ විශ්වවිද්‍යාලය මඟින් ලබාදෙන පරිවර්ථකය යි.)
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default About;
