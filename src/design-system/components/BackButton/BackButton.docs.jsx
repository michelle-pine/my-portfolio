import BackButton from './BackButton';
import Title from '../Title';

export default {
  name: 'BackButton',
  summary: 'Returns to the previous page in history: the list the reader came from, with its filters intact.',
  rules: [
    'Put it first on a detail page, directly before the Title. Wider than 925px it floats top left and pads the Title; narrower, it centres above it.',
    'It goes back in history, never to a fixed route. Do not use it on top-level pages.',
  ],
  props: [],
  examples: [
    {
      title: 'Before a page title',
      note: 'Live: clicking it here goes back a page.',
      Demo: () => (
        <>
          <BackButton />
          <Title title="Project Name" overrideTitle="Design System" />
        </>
      ),
      code: '<BackButton />\n<Title title="Daylight (2018)" />',
    },
  ],
};
