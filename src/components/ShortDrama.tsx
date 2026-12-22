import { useState } from 'react';
import { Clapperboard, Lock, PlayCircle, ArrowLeft } from 'lucide-react';
import VideoEmbed from './VideoEmbed';

const episodes = [
  { number: 1, title: '5살이 되다', youtubeId: 'eOELi_776jI', published: true },
  { number: 2, title: '5살이 됐을 뿐인데 목격자가 됐다', youtubeId: 'UN0XtqkNWFY', published: true },
  { number: 3, title: '키 재러 올라갔는데, 속마음까지 들켰다', youtubeId: '', published: false },
  { number: 4, title: '국민학교 졸업했는데, 초등학생이 나보고 동생이래', youtubeId: '', published: false },
];

interface ShortDramaProps { onHome?: () => void; }

export default function ShortDrama({ onHome }: ShortDramaProps) {
  const [selected, setSelected] = useState(2);
  const episode = episodes.find(e => e.number === selected && e.published && e.youtubeId);
  if (!onHome) return null;
  return (
    <section className="max-w-5xl mx-auto px-4 py-8 md:py-12">
      <button onClick={onHome} className="flex items-center gap-2 mb-6 font-bold text-slate-500 dark:text-slate-300">
        <ArrowLeft size={20} /> 홈으로 돌아가기
      </button>
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 md:p-8 shadow-lg">
        <div className="flex items-center gap-2 text-violet-500 font-bold text-sm mb-3"><Clapperboard size={20} /> 유보통합 홍보 숏폼 드라마</div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white break-keep">눈 떠보니 내가 다섯 살</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-3 mb-6">어느 날 다섯 살이 된 공무원! 아이의 일상 속에서 만나는 유보통합 이야기. 매주 한 편씩 공개됩니다.</p>
        {episode && (
          <div key={episode.number}>
            <VideoEmbed youtubeId={episode.youtubeId} title={episode.number + '화. ' + episode.title} />
            <h2 className="text-xl font-black mt-4 mb-6 dark:text-white">{episode.number}화. {episode.title}</h2>
          </div>
        )}
        <div className="flex flex-col gap-3">
          {episodes.map(ep => {
            const available = ep.published && !!ep.youtubeId;
            return (
              <button key={ep.number} disabled={!available} onClick={() => setSelected(ep.number)} aria-pressed={selected === ep.number && available}
                className={'w-full rounded-2xl border p-4 flex items-center gap-3 text-left transition-all ' + (available ? 'border-violet-300 bg-violet-50 dark:bg-violet-950/30 hover:border-violet-500' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 opacity-70 cursor-not-allowed') + (selected === ep.number && available ? ' ring-2 ring-violet-500' : '')}>
                {available ? <PlayCircle className="text-violet-500 shrink-0" /> : <Lock className="text-slate-400 shrink-0" />}
                <span className="flex-1 font-bold text-slate-700 dark:text-white break-keep">{ep.number}화. {ep.title}</span>
                <span className={'shrink-0 text-xs font-bold rounded-full px-3 py-1 ' + (available ? 'bg-violet-100 text-violet-700' : 'bg-slate-200 text-slate-600')}>{available ? '시청하기' : 'Coming Soon'}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-8 text-center text-xs text-slate-400">제작: 전북특별자치도교육청 유초등특수교육과 유보통합팀</p>
      </div>
    </section>
  );
}

