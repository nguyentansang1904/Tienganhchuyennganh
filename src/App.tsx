import { Toaster } from 'sonner';
import Layout from './components/Layout';
import { EmptyState, LinkButton } from './components/kit';
import { href, useSegments } from './lib/router';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import More from './pages/More';
import Review from './pages/Review';
import Topic, { TopicSet } from './pages/Topic';
import LessonReader from './pages/Lessons';
import { PracticeHub, PracticeSet } from './pages/Practice';
import Vocabulary from './pages/Vocabulary';
import Exam from './pages/Exam';
import { OralList, OralPractice } from './pages/Oral';
import Bank from './pages/Bank';
import DeCuong from './pages/DeCuong';
import { MistakeList, MistakeRetry } from './pages/Mistakes';
import { AttemptReview, HistoryList } from './pages/History';
import Settings from './pages/Settings';
import { Compass } from 'lucide-react';

/** Bảng định tuyến: #/duong-dan → trang tương ứng. */
function Routes() {
  const [page, a, b] = useSegments();
  switch (page) {
    case undefined:
      return <Home />;
    case 'lessons':
      if (!a) return <Home />;
      return b ? <TopicSet unitId={Number(a)} setId={b} /> : <Topic key={a} unitId={Number(a)} />;
    case 'de-cuong':
      return <DeCuong a={a} b={b} />;
    case 'review':
      return <Review key={a} unitId={Number(a ?? 1)} />;
    case 'more':
      return <More />;
    case 'progress':
      return <Dashboard />;
    case 'read':
      return <LessonReader key={a} passageId={a} />;
    case 'practice':
      return a ? <PracticeSet setId={a} /> : <PracticeHub />;
    case 'vocab':
      return <Vocabulary unitId={a === 'unit' && b ? Number(b) : undefined} />;
    case 'exam':
      return <Exam run={a === 'run'} template={a} />;
    case 'oral':
      return a ? <OralPractice id={a} /> : <OralList />;
    case 'bank':
      return <Bank />;
    case 'mistakes':
      return a ? <MistakeRetry key={a} setId={a} /> : <MistakeList />;
    case 'history':
      return a ? <AttemptReview attemptId={a} /> : <HistoryList />;
    case 'settings':
      return <Settings />;
    default:
      return <EmptyState icon={Compass} title="Không tìm thấy trang" action={<LinkButton href={href('/')}>Về trang chủ</LinkButton>} />;
  }
}

export default function App() {
  return (
    <Layout>
      <Routes />
      <Toaster position="top-right" theme="light" richColors closeButton />
    </Layout>
  );
}
