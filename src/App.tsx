import React, { useState, useEffect } from 'react';
import { 
  Book, ChevronRight, X, Newspaper, Calendar as CalendarIcon, 
  MapPin, RefreshCw, ArrowUpRight, Loader2, Home, Search, 
  Eye, Map as MapIcon, Phone, CheckCircle2, Sparkles, LayoutGrid,
  Compass, CloudSun, Wind, Sprout, Flower2, Heart, Rabbit, Plus,
  ArrowDown, ArrowUp
} from 'lucide-react';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

import UniversalUploadModal from './components/UniversalUploadModal';
import IssueCard from './components/IssueCard';
import NoticeBoard from './components/NoticeBoard';
import NewsFeed from './components/NewsFeed';
import CustomPDFViewer from './components/CustomPDFViewer';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ResourceMap from './components/ResourceMap';

import FaqBoard from './components/FaqBoard';
import InquiryBoard from './components/InquiryBoard';
import CareAdmin from './components/CareAdmin';
import HomeHero from './components/HomeHero';
import TopicPage from './components/TopicPage';
import ShortDrama from './components/ShortDrama';

const careInstitutions = [
  {
    name: '군산도담유치원',
    address: '전북특별자치도 군산시 산북동 칠성1길 26',
    phone: '063-464-9215',
    hours: ['(월~금) 07:30~08:30', '(월~금) 17:00~20:00', '(방학) 07:30~20:00'],
  },
  {
    name: '익산맑은샘유치원',
    address: '전북특별자치도 익산시 오산면 항쟁로 129',
    phone: '063-858-6635',
    hours: ['(월~금) 07:30~08:30', '(월~금) 17:00~19:30', '(방학) 07:30~19:30'],
  },
  {
    name: '이튼유치원',
    address: '전북특별자치도 전주시 틀못1길 6-7',
    phone: '063-714-3434',
    hours: ['(월~금) 07:30~08:30', '(월~금) 16:30~19:30', '(방학) 08:30~16:30'],
  },
  {
    name: '성만유치원',
    address: '전북특별자치도 김제시 요촌동1길 43-4',
    phone: '0507-1409-0013',
    hours: ['(월~금) 07:30~09:00', '(월~금) 16:30~19:30', '(방학) 07:00~17:00'],
  },
  {
    name: '하나유치원',
    address: '전북특별자치도 전주시 정여립로 1114-10',
    phone: '0507-1320-4892',
    hours: ['(토) 08:30~16:30'],
  },
  {
    name: '소율어린이집',
    address: '전북특별자치도 전주시 완산구 삼천천변3길 20',
    phone: '063-228-0162',
    hours: ['(월~금) 07:30~08:30', '(월~금) 16:30~20:30', '(방학) 07:30~16:30'],
  },
  {
    name: '숲아띠어린이집',
    address: '전북특별자치도 익산시 부송로3길 27',
    phone: '063-838-0000',
    hours: ['(월~금) 07:00~09:00', '(월~금) 16:30~19:30', '(방학) 07:00~19:30'],
  },
];

function CareDirectory({ onHome }: { onHome: () => void }) {
  return (
    <section aria-labelledby="care-directory-title" className="mx-auto w-full max-w-5xl px-4 py-10 md:py-14">
      <h1 id="care-directory-title" className="text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
        거점형 돌봄기관 안내
      </h1>
      <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-slate-800 dark:border-amber-800 dark:bg-slate-800 dark:text-slate-200">
        온라인 신청은 잠시 중단되었습니다. 돌봄 이용과 운영시간은 해당 기관에 문의해 주세요.
      </p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {careInstitutions.map(({ name, address, phone, hours }) => (
          <li key={name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">{name}</h2>
            <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <dt className="font-bold">주소</dt>
              <dd>{address}</dd>
              <dt className="font-bold">전화번호</dt>
              <dd>
                <a className="font-semibold text-sky-700 underline underline-offset-2 dark:text-sky-300" href={`tel:${phone}`} aria-label={`${name} 전화 ${phone}`}>
                  {phone}
                </a>
              </dd>
              <dt className="font-bold">운영시간</dt>
              <dd>
