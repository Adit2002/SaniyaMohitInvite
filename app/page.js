import content from '../data/wedding-content.json';
import Book from '../components/Book';

export default function Page() {
  return <Book content={content} />;
}
