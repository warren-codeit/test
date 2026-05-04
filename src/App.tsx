/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  ArrowRight, 
  Droplet, 
  Leaf, 
  Sprout, 
  Sparkles, 
  Home, 
  Sun, 
  Trees, 
  Smile, 
  Flower2, 
  Calendar, 
  History, 
  CalendarDays, 
  ChevronRight, 
  BarChart3, 
  Heart, 
  HelpCircle, 
  Trophy, 
  Edit, 
  Search, 
  Book, 
  Users, 
  User, 
  Thermometer, 
  Camera, 
  Menu, 
  Scissors
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// --- Types ---
type View = 'dashboard' | 'schedule' | 'detail' | 'community';

// --- Mock Data ---
const MONTHLY_STATS = [
  { name: '7월', value: 12 },
  { name: '8월', value: 18 },
  { name: '9월', value: 16 },
  { name: '10월', value: 24, current: true },
  { name: '11월', value: 5 },
];

const FEEDS = [
  {
    id: 1,
    tag: '몬스테라',
    likes: 124,
    title: '새 잎이 돋아났어요!',
    description: '드디어 기다리던 새 잎이 돌돌 말려 나오기 시작했습니다. 이번에는 구멍이 아주 예쁘게 뚫려 있네요.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDn2GtyNJKACloWChdjFjZ7Try5wrEYAbOKN5Z6egXQmNzgtx4n9ng89ZKOlBLkMEMp5zQxOhzz_HXBlCB_VLHf748pxFdmklAv4WB1_LoEOm6OPZyAizXLgvgOJzdyyBQebTnZFaxTumhylXqa7fZiqe-kImaL19oB0c4cPiaMIMJK_G7w9NhleO74WaSJAb_8x-YpgTDr4khPPgxso-gzJvBNthhz4EMtPo6OMcnlPSLOf_DnnAzXs6gGwG1urHam6LJ0v5cwD8ub'
  },
  {
    id: 2,
    tag: '다육이',
    likes: 89,
    title: '반려 다육 식구들',
    description: '작은 친구들이지만 존재감은 확실해요. 햇살 좋은 창가에서 옹기종기 모여있는 모습이 너무 귀여워요.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsEUnjDUfHlfdRKUDBcU_hpYQ3b_hBEWohrvl-jeV0I0vAuHlE8ASfRNNnT99SKJYlv-o5kFibBrW1NX89Y4TUSE4M6UOWBWRa0Qqn_Lr09MBk8Y1NMa5EwLArH3GHfJ_9G4bORpg4yXFwOSUj--Uo7QuhASaZlx30dFu4R7uEQu9vGC56wIojsTtlz1spVmUEsjDXp4f0DCq7xwuTwMlKoJCCwtZG9cNBiGbkouaINWdiKQYYRkL5NobS0s-4fW_0fhTUF-7AmOij'
  },
  {
    id: 3,
    tag: '떡갈고무나무',
    likes: 215,
    title: '거실의 수호신',
    description: '집에 들어올 때마다 반겨주는 든든한 고무나무입니다. 물 주는 시기만 잘 맞추면 정말 잘 자라요.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzG-CEW3W2XmpFgoKLbvs1n6RU14918SdMIfHiSIUcMA-F-V2wvpCqIiTAeKF41wa_asFFJtWqEeG4rcVs5zI9B6xPwa4gw3boce0iJp7NHLwxdj3Cbzb2C6E5FUDsAOZBhJ9i_NWH7cj4KUklAGOPtaI_tbsR1aejdEW_n72PeLaleVq1OL7yxzEVAZCiUILMeVYIV86piE2spaN60fIERR1HrHpvCtogR7vzApEdAviwxX2QcBZ_qFQQfKKddGInmbpE_j5_bKqn'
  }
];

// --- Components ---

const Navbar = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => (
  <header className="bg-white/90 backdrop-blur-md border-b border-brand-surface-container sticky top-0 z-50 transition-all">
    <nav className="flex justify-between items-center w-full px-8 md:px-16 max-w-[1440px] mx-auto h-20">
      <div 
        className="text-xl font-bold text-brand-primary tracking-tighter cursor-pointer"
        onClick={() => setView('dashboard')}
      >
        현대 식물학자
      </div>
      <div className="hidden md:flex gap-10 items-center text-sm tracking-wide">
        {[
          { id: 'dashboard', label: '홈' },
          { id: 'schedule', label: '케어 일정' },
          { id: 'community', label: '커뮤니티' },
          { id: 'detail', label: '마이 페이지' }
        ].map(nav => (
          <button
            key={nav.id}
            onClick={() => setView(nav.id as View)}
            className={`font-medium transition-all duration-300 relative pb-1 ${
              currentView === nav.id ? 'text-brand-primary font-bold' : 'text-stone-500 hover:text-brand-primary'
            }`}
          >
            {nav.label}
            {currentView === nav.id && (
              <motion.div 
                layoutId="nav-underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" 
              />
            )}
          </button>
        ))}
      </div>
      <button className="bg-brand-primary-container text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all active:scale-95 hover:bg-brand-primary shadow-sm flex items-center gap-2">
        <Plus size={16} strokeWidth={3} />
        새 식물 추가
      </button>
    </nav>
  </header>
);

const Footer = () => (
  <footer className="bg-brand-surface-container/50 border-t border-brand-surface-container mt-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 md:px-16 py-12 max-w-[1440px] mx-auto items-center">
      <div>
        <div className="text-lg font-bold text-brand-primary mb-4">현대 식물학자</div>
        <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
          당신의 도시 생활에 자연의 숨결을 불어넣는 스마트 반려식물 케어 가이드입니다. 전문가의 지식과 현대적인 감각을 담았습니다.
        </p>
      </div>
      <div className="flex flex-col md:items-end gap-6">
        <div className="flex gap-8 text-xs">
          <a className="text-stone-400 hover:text-stone-600 transition-all hover:underline" href="#">이용약관</a>
          <a className="text-stone-400 hover:text-stone-600 transition-all hover:underline" href="#">개인정보처리방침</a>
          <a className="text-stone-400 hover:text-stone-600 transition-all hover:underline" href="#">고객센터</a>
        </div>
        <div className="text-xs text-stone-500 opacity-80">
          © 2024 현대 식물학자. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
);

// --- Views ---

const DashboardView = ({ onPlantClick }: { onPlantClick: () => void }) => {
  const plants = [
    { name: '몬스테라', sci: 'Monstera Deliciosa', status: ['건강함', '물주기 2일 전'], img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0u77htQajxdestM6liXK0ooivy_QIzedQIxyjQqDm7TRHsR-llz6chDUb8jN97ibwhIXsTMmcaEi7NpuDWsfHTK4dK_P3HzFwMyikQRM1BwuDBhJs7NDhUYtrIu1X7PQshTj38WRvTygntrZ1i_Tp7g2rw8fgBltUvRNFLC1lVKxkNSNMAIftSpdWsLDQE1l0pOtibeRO_vLSl6gQcB9kN8flQ0bwqw9FaqkTxckZ_ptGFojLZl8HFuJIUwfjr0C2RF5pAs4LJuv2' },
    { name: '떡갈고무나무', sci: 'Ficus Lyrata', status: ['적응중', '통풍 필요'], img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXh8-927C8-sQGIpz9oyv85Kv-jzOnabSbT2UNcXwzY1Mm9KLn0Yplzf7PbJnwjjD6Z4nVRva2tdPoVQUO-ISJX8sKG-nktK40w67TP5PFP3EbNw8FwPvzkBzB_U7_jWKFHfKd0QYm1uHPTU_ei9UJCaW96BDH6j94uhTnChgqhr-RaPi2LamMthkjJc96bfk3aAnmHml_NlWlm6jDK5f5IpKPev5R4LartqpqwC9ivjqbtww2C8YDDF01xxrROuC1VczAkBAb8B9s' },
    { name: '녹영', sci: 'Curio Rowleyanus', status: ['건강함', '물주기 필요'], img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqSZxNFKgv321GMAXOJ_JsqXmVJcTiWBRSXbrm4Im2TRocdCv_eX00L_mEqCsWN7ZThhzNFXStJwhJDRcZmXPJK6buUbTeTTPIsShUU7rI5ryEOcePy39Ja6ZiAg8xyTaqMRyceEdwu0TAI9qAZopmT9y7j5ORCVd2pmNq_zqMrTUxCd1orukx2KsN98Lkwc-Bz24ZE0v4z-45n-rGcgWUIK8P9B_tM5R-Oz3mIyq5QW1y0sO2pvQzkSdHSm56oVTseYiANieTYkaX' },
    { name: '산세베리아', sci: 'Sansevieria trifasciata', status: ['최상의 상태'], img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIl2LYbByBCBQmTro_5xYWW8A3ttSqTEig02lkhXwEbjD2jaPIyOXHYevXjB8x4S5UJlpHf5_8h9ejF4_Z9xdJwbbhswOHXXrjhrLXlftbcrWei1jfajsDkgsvX-WjFdpY2kF9KQNJBCwBcM22EZvlZZBZ-uPP0GsKdbk2CO3dt3pAQuK3rDqEsRXa-fya1jZ8NBXYKKBHpZZsZeeu6skJ0IDmNi-03gLBRef9sN8nCv1jnbzorw1OVEoRWZqnXbm3OsG8NkGnH0mk' }
  ];

  return (
    <div className="space-y-16">
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-brand-primary text-xs font-bold tracking-widest uppercase">My Sanctuary</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-1">나의 반려식물</h2>
          </div>
          <button className="text-brand-secondary text-sm font-semibold hover:underline flex items-center gap-1 group">
            전체보기 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {plants.map((plant, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
              onClick={onPlantClick}
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-all duration-500">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  src={plant.img} 
                  alt={plant.name}
                />
              </div>
              <h3 className="text-xl font-bold text-stone-900">{plant.name}</h3>
              <p className="text-sm text-stone-500">{plant.sci}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {plant.status.map((s, j) => (
                  <span key={j} className={`px-3 py-1 rounded-full text-[10px] font-bold ${s.includes('필요') ? 'bg-red-50 text-red-600' : 'bg-brand-surface-container text-brand-secondary'}`}>
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-brand-surface-low rounded-2xl p-10">
        <div className="mb-8 flex items-center gap-3">
          <Calendar className="text-brand-primary" />
          <h2 className="text-2xl font-bold text-stone-900">다가오는 케어 일정</h2>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {[
            { tag: 'D-Day', title: '몬스테라 물주기', meta: '오후 2시 권장', icon: Droplet, isToday: true },
            { tag: 'D-2', title: '녹영 영양제 투여', meta: '희석 비료 사용', icon: Leaf },
            { tag: 'D-5', title: '고무나무 분갈이', meta: '토분 추천', icon: Sprout },
            { tag: 'D-7', title: '산세베리아 잎 닦기', meta: '부드러운 융 사용', icon: Sparkles }
          ].map((care, i) => (
            <div key={i} className={`flex-none w-80 bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow ${care.isToday ? 'border-2 border-brand-primary' : ''}`}>
              <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <care.icon size={24} />
              </div>
              <div>
                <p className={`text-xs font-bold ${care.isToday ? 'text-brand-primary' : 'text-brand-secondary'} mb-0.5`}>{care.tag}</p>
                <h4 className="font-bold text-stone-900">{care.title}</h4>
                <p className="text-[10px] text-stone-400 italic">{care.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-stone-900">식물 도감 카테고리</h2>
          <p className="text-sm text-stone-500 mt-1">당신의 공간에 어울리는 새로운 친구를 찾아보세요.</p>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar">
          {[
            { icon: Home, label: '실내 공기정화' },
            { icon: Sun, label: '햇빛을 좋아하는' },
            { icon: Trees, label: '반려동물 안전' },
            { icon: Droplet, label: '수경 재배 가능' },
            { icon: Smile, label: '초보자 추천' },
            { icon: Flower2, label: '선인장 & 다육' },
            { icon: Sun, label: '그늘에서도 쑥쑥' }
          ].map((cat, i) => (
            <button key={i} className="flex-none px-8 py-4 bg-white rounded-full border border-stone-200 hover:border-brand-primary hover:bg-brand-primary/5 transition-all flex items-center gap-3 group">
              <cat.icon size={18} className="text-stone-400 group-hover:text-brand-primary transition-colors" />
              <span className="text-sm font-semibold text-stone-700">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

const ScheduleView = () => {
  return (
    <div className="space-y-12">
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-stone-900">케어 일정 관리</h1>
          <p className="text-sm text-stone-500">반려 식물들의 건강한 성장을 위한 맞춤형 스케줄입니다.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-brand-primary-container transition-all active:scale-95">
          <CalendarDays size={20} />
          기록 추가
        </button>
      </header>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <Calendar size={20} className="text-brand-primary" />
          <h2 className="text-xl font-bold">다가오는 일정</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 relative overflow-hidden rounded-3xl bg-brand-surface-container p-8 flex flex-col justify-between group shadow-sm min-h-[300px]">
            <div className="absolute top-0 right-0 w-1/2 h-full">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvBEQaOIwcT9Yd0gxEHDdD7-sshzbABlMJFGUuauC7tNReNlILCa-J6p2aCQPG4Ea94XZHjQSV3Qq98rOwZOjTpb89Aqn4EoFYTUtbRqtRyWGQxx-zpmcG833VAl0uL-2ajAFtzEBnggo1Mp7daSkAA8LDv9U2BQMuYnmPG1ZDd49NGuYOSKDi8qweS9iKhAe88bR-fQBWfJQwK4qCI-VHFqEwTc9P3lZtdmPH5EBmjS4Tp6dTJfWwlImqzTVtZ3v8Zq5APbGgNdko" 
                alt="Monster"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-brand-surface-container"></div>
            </div>
            <div className="relative z-10 w-1/2 space-y-6">
              <span className="inline-block bg-brand-primary text-white px-4 py-1.5 rounded-full text-xs font-bold">D-1</span>
              <div>
                <h3 className="text-3xl font-bold text-brand-primary">몬스테라</h3>
                <p className="text-lg text-stone-500">수분 보충 및 영양제 투여</p>
              </div>
              <div className="flex items-center gap-4 text-brand-secondary">
                <div className="flex items-center gap-1 text-sm font-bold">
                  <Droplet size={18} />
                  500ml
                </div>
                <div className="flex items-center gap-1 text-sm font-bold">
                  <Calendar size={18} />
                  10월 24일
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex-1 rounded-3xl bg-brand-surface-low p-6 flex flex-col justify-between shadow-sm border border-brand-surface-container">
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-inner bg-white">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_LxLMp--H6jPJIeWyJ52g5v0qzE6_rGE1i9ytKzoZ80h4ppbWd_oW2k5b1klQvEMxQTohN6AnOez7kDls7_hSDBzbutzopoVu1ZY5cWZtrZ8r4YfTbHNt39oIOJiWwHtwaaAX7QhMu3kWgElHYFN56pMB2ImI7oCKFxpH4UAYx9e-cWuCgMo7-63kaNdWZv0VwzgmSmXQ49mdnEFmO9UAMmFpFD8BzGspAPUaI5Q8gRrZoFlN-6ud4NeVxN22vjy3Rhoxz-FP03Bf" />
                </div>
                <span className="bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full text-[10px] font-bold">D-3</span>
              </div>
              <div className="mt-4">
                <h4 className="text-lg font-bold">다육이 루루</h4>
                <p className="text-sm text-stone-500">햇빛 샤워</p>
              </div>
              <div className="mt-4 pt-4 border-t border-brand-surface-container flex items-center gap-2 text-brand-primary text-xs font-bold">
                <Sun size={16} />
                오전 10시 - 오후 2시
              </div>
            </div>
            <div className="flex-1 rounded-3xl bg-white p-6 flex flex-col justify-between shadow-sm border border-brand-surface-container">
               <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-inner bg-stone-100">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7iuGtBJ2OHOnLS3GxZ7kn_waoitrBdMUzboJbVrLG3XxVifxI_Ypk1kakrMZjBXy0iKoK6ElruGzYWgxP294nFOxWAKLsylCA3x1_TuO6SLtqWmb_FbPDnwaxRPFu7RhrsLGC1Rqs_GB-a1wlLTcU_fjxfh4f8zkHJQ4Iw4HzeDNo2UY795zQvn09Iq-wJbHNQa5H_0TkjrZDBdehVL9Wq2dHmiANQTpYjfTTodx5GraB6IiHATSDSUT8KLod-5GAyTXTv5FDDA9e" />
                </div>
                <span className="bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full text-[10px] font-bold">D-5</span>
              </div>
              <div className="mt-4">
                <h4 className="text-lg font-bold">올리브 나무</h4>
                <p className="text-sm text-stone-500">가지치기 및 분갈이</p>
              </div>
              <div className="mt-4 pt-4 border-t border-brand-surface-container flex items-center gap-2 text-brand-primary text-xs font-bold">
                <Scissors size={16} />
                준비물: 전정가위, 마사토
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-8">
            <History size={20} className="text-stone-400" />
            <h2 className="text-xl font-bold">지난 케어 기록</h2>
          </div>
          <div className="space-y-4">
            {[
              { date: 'OCT 20', icon: Droplet, name: '필로덴드론', task: '물 주기 완료 (250ml)' },
              { date: 'OCT 18', icon: Sparkles, name: '산세베리아', task: '잎 닦아주기 및 해충 점검' },
              { date: 'OCT 15', icon: Smile, name: '스킨답서스', task: '영양제 투여' }
            ].map((record, i) => (
              <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-white shadow-sm border border-transparent hover:border-brand-primary/20 transition-all group cursor-pointer">
                <div className="flex items-center gap-6">
                  <div className="text-center min-w-[60px]">
                    <span className="block text-[10px] font-bold text-stone-400 tracking-widest">{record.date.split(' ')[0]}</span>
                    <span className="block text-2xl font-bold text-brand-primary">{record.date.split(' ')[1]}</span>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-brand-surface-low flex items-center justify-center text-brand-primary shadow-inner">
                    <record.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">{record.name}</h4>
                    <p className="text-sm text-stone-500">{record.task}</p>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-primary flex items-center gap-1 font-bold text-sm">
                  자세히 보기 <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-brand-primary text-white shadow-xl">
            <h3 className="text-xl font-bold mb-4">이번 달 케어 요약</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm opacity-80">총 케어 횟수</span>
                <span className="text-2xl font-bold">24회</span>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div className="bg-white h-full w-[75%] rounded-full"></div>
              </div>
              <p className="text-[10px] opacity-70 italic">"지난달보다 식물들의 상태가 15% 더 좋아졌습니다."</p>
            </div>
          </div>
          <div className="p-6 rounded-3xl border border-brand-primary/20 bg-white">
            <h4 className="text-xs font-bold text-brand-primary mb-2 uppercase tracking-wider">식물 집사 팁</h4>
            <p className="text-sm text-stone-600 leading-relaxed font-medium">가을철에는 습도가 낮아지므로 가습기를 활용하거나 잎에 분무를 자주 해주세요.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 size={20} className="text-brand-secondary" />
          <h2 className="text-xl font-bold">월별 케어 통계</h2>
        </div>
        <div className="bg-brand-surface-low rounded-3xl p-8 h-[300px]">
           <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MONTHLY_STATS}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9E8E3" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 12, fill: '#73796F'}}
                dy={10}
              />
              <Tooltip 
                cursor={{fill: '#F1EFE7'}}
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'}}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                {MONTHLY_STATS.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.current ? '#334F2B' : '#AFD0A1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};

const PlantDetailView = () => {
  return (
    <div className="space-y-20">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 relative group">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-xl bg-brand-surface-container">
            <img className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwDk2XkCGvDi5hk2OYm-eoTrjEKe__BCnhvd0ZCyM9ManI27fLyKD42-DLi3V5r3g1Eomj0wN1EikGj9qMMI0yjWFVHlIKnO9hRCZytbWqEzNQ71_rHZVR61e-vhFTz8G7v86iLnbk2-0rr-z51rfDyLlcTDGeZ3UleUzNNwvapdTBlQI3905uuodbRcjdC207dpIZvOM7rDioS9H7sugL5apsGazGoS5qYDIb4W5b06vZfhhlUtWaNDqWNuCCFqppNZB0f6QxD44p" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-primary-container/10 backdrop-blur-xl rounded-full flex items-center justify-center border-8 border-brand-background shadow-lg text-brand-primary">
            <Droplet size={32} />
          </div>
        </div>
        <div className="lg:col-span-5 flex flex-col h-full pt-4">
          <div className="flex gap-2 mb-6">
            <span className="bg-brand-surface-container text-brand-primary px-4 py-1.5 rounded-full font-bold text-xs">건강함</span>
            <span className="bg-brand-surface-container text-tertiary-container text-[#7a5a14] px-4 py-1.5 rounded-full font-bold text-xs">물주기 2일 전</span>
          </div>
          <h1 className="text-4xl font-bold text-stone-900 mb-2">몬스테라</h1>
          <p className="text-xl text-stone-500 italic mb-8 font-medium">Monstera Deliciosa</p>
          <p className="text-stone-600 mb-10 leading-relaxed font-medium">
            구멍 뚫린 잎이 매력적인 몬스테라는 실내 인테리어의 중심이 됩니다. 습한 환경을 좋아하지만 과습은 주의해야 하며, 밝은 간접 광에서 가장 잘 자랍니다.
          </p>
          <div className="flex gap-4 mb-12">
            <button className="flex-1 bg-brand-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-primary-container transition-all active:scale-95 shadow-md">
              <Droplet size={20} />
              오늘 물 줬어요
            </button>
            <button className="flex-1 border border-brand-surface-container text-brand-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white transition-all active:scale-95">
              <Camera size={20} />
              사진 추가
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Droplet, label: '물주기', val: '주 1-2회', sub: '겉흙이 말랐을 때 듬뿍' },
              { icon: Sun, label: '햇빛', val: '반양지', sub: '밝은 간접광 선호' },
              { icon: Thermometer, label: '적정 온도', val: '18-27°C', sub: '추위에 약함 (10°C 이상)' },
              { icon: Leaf, label: '난이도', val: '쉬움', sub: '초보자에게 추천' }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-brand-surface-low rounded-2xl flex flex-col gap-2 shadow-sm">
                <item.icon size={20} className="text-brand-primary" />
                <div className="text-xs font-bold text-brand-secondary">{item.label}</div>
                <div className="text-lg font-bold text-stone-900">{item.val}</div>
                <div className="text-[10px] text-stone-400 font-medium">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">케어 기록</h2>
            <button className="text-brand-primary text-sm font-bold">전체보기</button>
          </div>
          <div className="relative pl-8 space-y-10">
            <div className="absolute left-[11px] top-2 bottom-0 w-px bg-brand-surface-container"></div>
            <div className="relative">
              <div className="absolute -left-[27px] w-4 h-4 rounded-full bg-brand-primary border-4 border-brand-background"></div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">오늘</span>
                <div className="font-bold text-stone-900">영양제 공급</div>
                <p className="text-xs text-stone-500">잎의 색이 선명해지도록 액체 비료를 주었습니다.</p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-[27px] w-4 h-4 rounded-full bg-brand-secondary border-4 border-brand-background"></div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">2일 전</span>
                <div className="font-bold text-stone-900">물주기 & 잎 닦기</div>
                <div className="w-24 h-24 rounded-lg mt-2 overflow-hidden bg-stone-100 shadow-inner">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ7PDdstjXcPfCRE2bMh80jn820fYETzF1bxDc0GTER5jJ8-Qyl3WLejHU4e4S5N9QHltTz6SPUeB67KLiLdq5d5yQWKZC2Kuuf5SiLgnzsGZY3vMYuKIITOIjTtJyrjBfj2puZVLlnla6alq0Vki_zhBMgfUPNbQVrVQvKYUYx3E2a3yR1XcYDMHmlxxC5Bhg_wfZwAz3Ue7xQ2Dq3Z0gzDkTYt9DmkLgsijvmF62HLc3v4iC54ZQw1BeKmuy12hM0FaUObot9wtr" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
           <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">비슷한 식물 추천</h2>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-6 no-scrollbar snap-x">
            {[
              { name: '필로덴드론', sci: 'Philodendron', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDN5JWO4pRh78yeEu45YGmepR0XQhhfDEnpS_7Ts-BxpGtzGT_R1Ipfsgkf-0VTyH4Mn4_piTpKiI58QozbASB3z7DP7vMI73NwoG9qnNAWYBOOvqR308yl3YUSnEBL3ll0JRPOMpm1v7uwwnKyyJOn6i8uwA8YJItnWwjvBo4pGQ22jRexvfzH6eFhCrUpNyHHdbTQ3mzXIEakNYe9ODyXhgnBLhBawPsdQdHRVxRAQjqQIlMPD9wASIwbP9djc97vCXLiiZExvNy0' },
              { name: '떡갈고무나무', sci: 'Ficus Lyrata', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9EtuHhyRo15LAaS-BjMUTwv9nFix9cKj2iy9MkIYCOEWidQe3iWm6VGHxDorld8iMth44SZdKlY0iqFMcZvoYrWjNBKPEOz5VotoNqDKEi2U4gTBHhTX7qLaUi4-8dvOiYzx__fWblUrhccn70ANsMjJarjOy1_BesiQbIbUbGfgTNqLrUI5c3AgHjA5LOdaV40oTNlV9T3xmBUtoc7qSi-ndXAOcl-hDU9T79t3WQGNGK3NGf9oUiMOQF61_0dMuR0PGO0mGoUkd' },
              { name: '스파티필름', sci: 'Spathiphyllum', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoilhkip3PnU8f8-z8vzHBoA810fp_IlQ-z7QMrnbgS02n6isxqYtIstjAouffzipA-KUZK3Chb3yQ6l9W888YIX5fts7-zPjRXJNtEveNa8Rw-r6nOmspikO9qZUA1gQIH6oS3jtO1jcK9U9wF0yu0OGx_F48sLpivP42finT8DERVdftSKcAL3DM3LKyIGzUTXmPQlRJqoJ0lCrr0wpCsUbgS_oIUeQvJMgNW5WowNzeUpzuhapJrEpqHkrg_xP1EhbvmHG0eSkJ' }
            ].map((p, i) => (
              <div key={i} className="flex-none w-64 snap-start group cursor-pointer">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 relative shadow-sm">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={p.img} />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full p-2 text-brand-primary shadow-sm">
                    <Heart size={14} fill="currentColor" />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-stone-900">{p.name}</h3>
                <p className="text-[10px] text-brand-secondary font-medium italic">{p.sci}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const CommunityView = () => {
  return (
    <div className="space-y-16">
       <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-brand-primary mb-2">오늘의 식물 피드</h1>
            <p className="text-stone-500 text-sm font-medium">식물학자들의 활기찬 일상을 확인해보세요.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEEDS.map((post) => (
            <motion.div 
              key={post.id}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(45,54,42,0.08)] transition-all duration-500"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={post.image} />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-brand-primary text-[10px] font-bold bg-brand-primary/10 px-3 py-1 rounded-full uppercase tracking-tighter">{post.tag}</span>
                  <div className="flex items-center text-red-500 gap-1 text-xs font-bold">
                    <Heart size={16} fill="currentColor" />
                    {post.likes}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-brand-primary transition-colors">{post.title}</h3>
                <p className="text-stone-500 text-sm line-clamp-2 leading-relaxed">{post.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex space-x-4 mb-8 overflow-x-auto no-scrollbar pb-2">
          {['전체', '질문', '자랑', '팁'].map((tab, i) => (
            <button 
              key={i} 
              className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${
                tab === '전체' ? 'bg-brand-primary text-white shadow-md' : 'bg-brand-surface-container text-stone-600 hover:bg-stone-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-brand-surface-low rounded-2xl p-8 border border-brand-surface-container/50">
            <div className="flex items-center gap-2 mb-6 text-brand-primary">
              <HelpCircle size={20} />
              <span className="text-lg font-bold">실시간 질문</span>
            </div>
            <ul className="space-y-6">
              {[
                { q: '잎 끝이 갈색으로 변하는데 왜 그럴까요?', t: '2분 전' },
                { q: '초보자가 키우기 쉬운 침실용 식물 추천해주세요.', t: '15분 전' },
                { q: '분갈이 흙 비율 어떻게 하시나요?', t: '1시간 전' }
              ].map((item, i) => (
                <li key={i} className={`flex justify-between items-center group cursor-pointer ${i !== 0 ? 'border-t border-brand-surface-container pt-6' : ''}`}>
                  <span className="text-sm font-medium group-hover:text-brand-primary transition-colors">{item.q}</span>
                  <span className="text-[10px] text-stone-400 font-bold">{item.t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-1 bg-brand-primary text-white rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between">
            <Trophy size={120} className="absolute -right-4 -bottom-4 opacity-10" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">이달의 팁</h3>
              <p className="text-sm opacity-90 leading-relaxed font-medium">과습을 방지하는 스마트한 배수층 만들기 노하우를 공개합니다.</p>
            </div>
            <button className="bg-white text-brand-primary font-bold text-xs px-4 py-2 rounded-lg w-fit relative z-10">보러가기</button>
          </div>
          <div className="md:col-span-1 bg-brand-surface-container/10 border-2 border-dashed border-brand-surface-container rounded-2xl p-8 flex flex-col items-center justify-center text-center">
             <h3 className="text-lg font-bold mb-4 text-brand-primary">자랑하기</h3>
             <div className="flex -space-x-3 mb-6">
                {[1,2,3].map(j => (
                   <div key={j} className="w-10 h-10 rounded-full border-2 border-brand-background overflow-hidden shadow-sm">
                      <img className="w-full h-full object-cover" src={`https://i.pravatar.cc/150?u=${j}`} />
                   </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-brand-background bg-white flex items-center justify-center text-[10px] font-bold text-brand-primary">+12</div>
             </div>
             <p className="text-xs text-stone-500 font-medium">방금 12명이 식물을 자랑했어요!</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 pb-20">
        <div>
          <h3 className="text-xl font-bold mb-6">인기 태그</h3>
          <div className="flex flex-wrap gap-2">
            {['#플랜테리어', '#초보식집사', '#수경재배', '#희귀식물', '#오늘의물주기', '#베란다정원'].map((tag, i) => (
              <span key={i} className="bg-white text-brand-primary px-4 py-2 rounded-full text-xs font-bold border border-brand-surface-container hover:bg-brand-primary hover:text-white transition-all cursor-pointer shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-6">추천 사용자</h3>
          <div className="space-y-4">
            {[
              { name: '그린썸_민지', f: '2.1k', img: 'https://i.pravatar.cc/150?u=a' },
              { name: '식물박사 정우', f: '1.5k', img: 'https://i.pravatar.cc/150?u=b' }
            ].map((user, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-md transition-all border border-brand-surface-container">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden shadow-inner border-2 border-brand-surface-container">
                    <img className="w-full h-full object-cover" src={user.img} />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">{user.name}</p>
                    <p className="text-[10px] text-stone-400 font-bold">팔로워 {user.f}</p>
                  </div>
                </div>
                <button className="text-brand-primary text-xs font-bold px-5 py-2 border-2 border-brand-primary rounded-xl hover:bg-brand-primary hover:text-white transition-colors">팔로우</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <button className="fixed bottom-10 right-10 bg-brand-primary text-white flex items-center gap-2 px-8 py-5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all z-40 group">
        <Edit size={20} className="transition-transform group-hover:rotate-12" />
        <span className="font-bold">글쓰기</span>
      </button>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<View>('dashboard');

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-primary-container/20">
      <Navbar currentView={view} setView={setView} />
      
      <main className="flex-grow w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12">
        <motion.div
          key={view}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {view === 'dashboard' && <DashboardView onPlantClick={() => setView('detail')} />}
          {view === 'schedule' && <ScheduleView />}
          {view === 'detail' && <PlantDetailView />}
          {view === 'community' && <CommunityView />}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
