import pageContent from './page-content';
import Interactions from './interactions';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-mist font-body text-ink antialiased">
      <div dangerouslySetInnerHTML={{ __html: pageContent }} />
      <Interactions />
    </div>
  );
}
