import MenuCard from './MenuCard';
import FlowLabel from './FlowLabel';
import {
  faKeyboard,
  faLanguage,
  faRightLeft,
  faFont,
} from '@fortawesome/free-solid-svg-icons';

const converters = [
  {
    icon: faKeyboard,
    tag: <FlowLabel from="Singlish" to="Unicode" />,
    title: 'Singlish to Unicode Converter',
    subtitle: 'UCSC Scheme',
    description:
      'Convert Singlish sounds to Sinhala Unicode using the University of Colombo School of Computing scheme.',
    sinhala:
      'කොළඹ විශ්වවිද්‍යාලය මඟින් ලබාදෙන පරිවර්තකයේ ආකාරයට සිංග්ලිෂ් වචන යුනිකේත ක්‍රමයට හැරවීම සඳහා.',
    link: '/ucsc',
  },
  {
    icon: faLanguage,
    tag: <FlowLabel from="Singlish" to="Unicode" />,
    title: 'Singlish to Unicode Converter',
    subtitle: 'Helakuru Phonetic Scheme',
    description:
      "Convert Singlish to Sinhala Unicode using Bhasha Lanka's familiar Helakuru phonetic keyboard layout.",
    sinhala:
      'භාෂා ලංකා ආයතනයේ හෙළකුරු යතුරු පුවරුවේ ආකාරයට සිංග්ලිෂ් වචන යුනිකේත ක්‍රමයට හැරවීම සඳහා.',
    link: '/helakuru',
  },
  {
    icon: faRightLeft,
    tag: 'Legacy font',
    title: 'Unicode to FMAbhaya Converter',
    subtitle: <FlowLabel from="Unicode" to="Wijesekara Layout" />,
    description:
      'Convert Sinhala Unicode letters to FMAbhaya format using the Wijesekara keyboard layout.',
    sinhala:
      'යුනිකේත ක්‍රමයට ලියන ලද සිංහල අකුරු, විජේසේකර යතුරු පුවරුව සහිත, අභය අකුරු මෝස්තරයට හැරවීම සඳහා.',
    link: '/toabhaya',
  },
  {
    icon: faFont,
    tag: 'Legacy font',
    title: 'FMAbhaya to Unicode Converter',
    subtitle: <FlowLabel from="Wijesekara" to="Unicode Layout" />,
    description:
      'Convert FMAbhaya text written with the Wijesekara keyboard layout back to Sinhala Unicode.',
    sinhala:
      'විජේසේකර යතුරු පුවරුව මඟින්, අභය අකුරු මෝස්තරයෙන් ලියන ලද සිංහල අකුරු සිංහල යුනිකේත බවට පරිවර්තනය.',
    link: '/tounicode',
  },
];

function SelectionDeck() {
  return (
    <div className="converter-grid">
      {converters.map((converter) => (
        <MenuCard key={converter.link} {...converter} />
      ))}
    </div>
  );
}

export default SelectionDeck;
