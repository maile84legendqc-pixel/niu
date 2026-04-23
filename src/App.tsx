/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  ArrowRight, 
  User, 
  Video, 
  Image as ImageIcon, 
  BarChart3, 
  Camera, 
  ChevronUp, 
  Home,
  Monitor,
  Smartphone,
  Watch,
  FolderOpen,
  ShoppingBag,
  ExternalLink,
  MessageSquare,
  Quote
} from 'lucide-react';

// --- Types ---
type Tab = 'HOME' | 'ABOUT' | 'VIDEO' | 'POSTER' | 'OPERATION' | 'PHOTO';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: Tab, setActiveTab: (t: Tab) => void }) => {
  const tabs = [
    { id: 'HOME', label: '首页', icon: <Home size={18} /> },
    { id: 'ABOUT', label: '关于我', icon: <User size={18} /> },
    { id: 'VIDEO', label: '视频作品', icon: <Video size={18} /> },
    { id: 'POSTER', label: '海报作品', icon: <ImageIcon size={18} /> },
    { id: 'OPERATION', label: '账号运营', icon: <BarChart3 size={18} /> },
    { id: 'PHOTO', label: '摄影作品', icon: <Camera size={18} /> },
  ];

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl">
      <div className="bg-white brutal-border rounded-full py-3 px-6 shadow-brutal flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-display text-2xl font-black">
          <div className="w-8 h-8 rounded-full border-4 border-black border-r-transparent animate-spin-slow" />
          <span className="hidden md:inline">NIUYUE</span>
        </div>
        
        <ul className="flex items-center gap-1 md:gap-4 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-bold text-sm transition-all whitespace-nowrap
                  ${activeTab === tab.id ? 'bg-black text-white' : 'hover:bg-zinc-100 text-zinc-600'}`}
              >
                <span className="md:hidden">{tab.icon}</span>
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <button className="w-10 h-10 rounded-full border-3 border-black bg-black text-white flex items-center justify-center hover:bg-zinc-800 transition-all">
            <Mail size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

const SectionHeader = ({ title, highlight, color = 'bg-brutal-red' }: { title: string, highlight: string, color?: string }) => (
  <div className="text-center mb-16 px-4">
    <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">
      {title} <span className={`text-white ${color} px-4 py-1 inline-block -rotate-1 shadow-brutal-sm`}>{highlight}</span>
    </h2>
  </div>
);

// --- Sections ---

const HomeView = () => {
  const [showCopyWechat, setShowCopyWechat] = useState(false);
  const [copiedWechat, setCopiedWechat] = useState(false);
  const [showCopyEmail, setShowCopyEmail] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselHover, setCarouselHover] = useState(false);
  const [carousel2Index, setCarousel2Index] = useState(0);
  const [carousel2Hover, setCarousel2Hover] = useState(false);
  const [carousel3Index, setCarousel3Index] = useState(0);
  const [carousel3Hover, setCarousel3Hover] = useState(false);
  const [carousel4Index, setCarousel4Index] = useState(0);
  const [carousel4Hover, setCarousel4Hover] = useState(false);
  const [carousel5Index, setCarousel5Index] = useState(0);
  const [carousel5Hover, setCarousel5Hover] = useState(false);
  const [carousel6Index, setCarousel6Index] = useState(0);
  const [carousel6Hover, setCarousel6Hover] = useState(false);
  const [carousel7Index, setCarousel7Index] = useState(0);
  const [carousel7Hover, setCarousel7Hover] = useState(false);

  const carouselImages = ['/对比1.png', '/对比2.png', '/对比3.png'];
  const carousel2Images = ['/选电脑1.png', '/选电脑2.png', '/选电脑3.png', '/选电脑4.png'];
  const carousel3Images = ['/抽奖1.png', '/抽奖2.png', '/抽奖3.png', '/抽奖4.png', '/抽奖5.png', '/抽奖6.png'];
  const carousel4Images = ['/抽奖11.png', '/抽奖12.png'];
  const carousel5Images = ['/h2.jpg', '/h3.jpg', '/h4.jpg', '/h5.jpg', '/h6.jpg'];
  const carousel6Images = ['/z19.jpg', '/z16.jpg', '/z9.jpg', '/z4.jpg'];
  const carousel7Images = ['/z10.jpg', '/z17.jpg', '/z11.jpg', '/z7.jpg', '/z5.jpg', '/z3.jpg'];

  useEffect(() => {
    if (carouselHover) return;
    const timer = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % carouselImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carouselHover, carouselImages.length]);

  useEffect(() => {
    if (carousel2Hover) return;
    const timer = setInterval(() => {
      setCarousel2Index(prev => (prev + 1) % carousel2Images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carousel2Hover, carousel2Images.length]);

  useEffect(() => {
    if (carousel3Hover) return;
    const timer = setInterval(() => {
      setCarousel3Index(prev => (prev + 1) % carousel3Images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carousel3Hover, carousel3Images.length]);

  useEffect(() => {
    if (carousel4Hover) return;
    const timer = setInterval(() => {
      setCarousel4Index(prev => (prev + 1) % carousel4Images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carousel4Hover, carousel4Images.length]);

  useEffect(() => {
    if (carousel5Hover) return;
    const timer = setInterval(() => {
      setCarousel5Index(prev => (prev + 1) % carousel5Images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carousel5Hover, carousel5Images.length]);

  useEffect(() => {
    if (carousel6Hover) return;
    const timer = setInterval(() => {
      setCarousel6Index(prev => (prev + 1) % carousel6Images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carousel6Hover, carousel6Images.length]);

  useEffect(() => {
    if (carousel7Hover) return;
    const timer = setInterval(() => {
      setCarousel7Index(prev => (prev + 1) % carousel7Images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carousel7Hover, carousel7Images.length]);

  const prevImage = () => {
    setCarouselIndex(prev => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const nextImage = () => {
    setCarouselIndex(prev => (prev + 1) % carouselImages.length);
  };

  const prevImage2 = () => {
    setCarousel2Index(prev => (prev - 1 + carousel2Images.length) % carousel2Images.length);
  };

  const nextImage2 = () => {
    setCarousel2Index(prev => (prev + 1) % carousel2Images.length);
  };

  const prevImage3 = () => {
    setCarousel3Index(prev => (prev - 1 + carousel3Images.length) % carousel3Images.length);
  };

  const nextImage3 = () => {
    setCarousel3Index(prev => (prev + 1) % carousel3Images.length);
  };

  const prevImage4 = () => {
    setCarousel4Index(prev => (prev - 1 + carousel4Images.length) % carousel4Images.length);
  };

  const nextImage4 = () => {
    setCarousel4Index(prev => (prev + 1) % carousel4Images.length);
  };

  const prevImage5 = () => {
    setCarousel5Index(prev => (prev - 1 + carousel5Images.length) % carousel5Images.length);
  };

  const nextImage5 = () => {
    setCarousel5Index(prev => (prev + 1) % carousel5Images.length);
  };

  const prevImage6 = () => {
    setCarousel6Index(prev => (prev - 1 + carousel6Images.length) % carousel6Images.length);
  };

  const nextImage6 = () => {
    setCarousel6Index(prev => (prev + 1) % carousel6Images.length);
  };

  const prevImage7 = () => {
    setCarousel7Index(prev => (prev - 1 + carousel7Images.length) % carousel7Images.length);
  };

  const nextImage7 = () => {
    setCarousel7Index(prev => (prev + 1) % carousel7Images.length);
  };

  const copyWechat = () => {
    navigator.clipboard.writeText('15041562311');
    setCopiedWechat(true);
    setTimeout(() => setCopiedWechat(false), 2000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('niuyuelzu@163.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };
  return (
    <div className="pt-32 pb-20 space-y-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h1 className="text-6xl md:text-8xl font-display font-black leading-[1.1]">
              <div className="relative inline-block pl-8">
                <span className="absolute -top-12 left-0 text-6xl md:text-8xl font-display font-black">
                  我是
                </span>
                <span className="bg-pink-500 text-white px-6 py-2 inline-block rotate-1 shadow-brutal transform transition hover:rotate-0 ml-28 mt-12">
                  牛月
                </span>
              </div>
            </h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-3xl text-zinc-500 max-w-lg leading-relaxed mt-8"
            >
              欢迎来到我的网站！很高兴认识你！
            </motion.p>
          </motion.div>

          <div className="flex flex-col gap-4 mt-36">
            <div 
              className="flex flex-wrap gap-4 items-center relative group"
              onMouseEnter={() => setShowCopyWechat(true)}
              onMouseLeave={() => setShowCopyWechat(false)}
            >
              <button className="brutal-button-black">
                <MessageSquare size={20} /> 微信
              </button>
              <span className="text-xl text-zinc-600 font-medium">15041562311</span>
              
              {showCopyWechat && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="brutal-button-white ml-2"
                  onClick={copyWechat}
                >
                  {copiedWechat ? '✓ 已复制' : '复制'}
                </motion.button>
              )}
            </div>
            <div 
              className="flex flex-wrap gap-4 items-center relative group"
              onMouseEnter={() => setShowCopyEmail(true)}
              onMouseLeave={() => setShowCopyEmail(false)}
            >
              <button className="brutal-button-white px-8">
                <Mail size={20} /> 邮箱
              </button>
              <span className="text-xl text-zinc-600 font-medium">niuyuelzu@163.com</span>
              
              {showCopyEmail && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="brutal-button-white ml-2"
                  onClick={copyEmail}
                >
                  {copiedEmail ? '✓ 已复制' : '复制'}
                </motion.button>
              )}
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <div className="brutal-card aspect-square bg-brutal-yellow overflow-hidden p-0">
            <img 
              src="/我的照片.jpg" 
              alt="Avatar" 
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-zinc-100 brutal-border -z-10 rounded-full" />
        </motion.div>
      </section>

      {/* Divider */}
      <div className="border-t-4 border-black" />

      {/* About Preview */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div className="relative order-2 md:order-1">
          <div className="brutal-card aspect-square bg-brutal-red rounded-full overflow-hidden p-0">
             <img 
              src="/我的照片关于我.jpg" 
              alt="Designer" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div 
            className="absolute -bottom-6 -right-6 brutal-card p-6 bg-white rotate-6 text-center space-y-2 cursor-pointer"
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="font-black text-xl">2001年9月</h4>
            <p className="font-black text-xl text-zinc-500">INTJ</p>
          </motion.div>
        </div>
        <div className="space-y-8 order-1 md:order-2">
          <h2 className="text-5xl font-display font-black leading-tight">
            <span className="bg-brutal-blue text-white px-6 py-2 text-6xl inline-block -rotate-1 shadow-brutal-sm -translate-y-2 translate-x-4">关于我</span>
          </h2>
          <ul className="space-y-8">
            <li className="flex gap-4">
              <div className="w-6 h-6 brutal-border bg-brutal-purple rounded shrink-0 mt-2" />
              <div>
                <p className="font-black text-2xl">教育背景</p>
                <p className="text-lg text-zinc-500">兰州大学新闻传播学硕士</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 brutal-border bg-brutal-red rounded shrink-0 mt-2" />
              <div>
                <p className="font-black text-2xl">实习经历</p>
                <p className="text-lg text-zinc-500">联想电商市场部内容营销实习生</p>
                <p className="text-lg text-zinc-500">网易传媒事业群内容编辑实习生</p>
                <p className="text-lg text-zinc-500">搜狐狐友APP社区运营实习生</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 brutal-border bg-brutal-blue rounded shrink-0 mt-2" />
              <div>
                <p className="font-black text-2xl">语言能力</p>
                <p className="text-lg text-zinc-500">英语六级、日语N2、普通话一乙</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 brutal-border bg-brutal-yellow rounded shrink-0 mt-2" />
              <div>
                <p className="font-black text-2xl">专业技能</p>
                <p className="text-lg text-zinc-500">PS、PR、剪映、SPSS、可画、计算机二级、Blender</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-zinc-50 py-8 brutal-border-y">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-4 px-4">
            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">
              视频 <span className="bg-brutal-blue text-white px-4 py-1 inline-block -rotate-1 shadow-brutal-sm">作品</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: '百万级播放营销短视频', 
                image: '/走错工位.png', 
                link: 'https://b23.tv/NydY8LH',
                description: <>全网播放 <strong>100w+</strong>，B站播放32w+，小红书播放20w+，天猫播放30w+，天猫超级短视频当周行业热度榜榜首。</>
              },
              { 
                title: '百万级播放新闻短视频', 
                image: '/院士.png', 
                link: 'http://xhslink.com/o/5GQlsVnT6xz',
                description: <>单条视频在兰州大学小红书官方账号仅有1w粉的情况下获点赞 <strong>3.9w</strong>，并被新华网教育号官方账号转载。该作品获当年度兰州大学"好新闻"作品二等奖。</>
              },
              { 
                title: '50w+播放软科普视频', 
                image: '/电脑老手.png', 
                link: 'https://b23.tv/u5Tf7V7',
                description: <>干货短视频「损伤电脑的三大行为」<br/>B站播放30w+，完播率<strong>78.3%</strong>，天猫超级短视频播放20w+，为同系列爆款复刻视频流量最高。</>
              },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="brutal-card flex flex-col items-center text-center p-0"
              >
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="w-full h-full relative group">
                    <div className="w-full h-full border-b-3 border-black overflow-hidden bg-white">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-bold text-lg px-6 py-3 brutal-border bg-black">点击跳转查看完整作品</span>
                    </div>
                  </a>
                ) : (
                  <div className={`w-full h-full ${item.color} flex items-center justify-center border-b-3 border-black`}>
                    {item.icon}
                  </div>
                )}
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl font-black">{item.title}</h3>
                  <p className="text-zinc-500">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid 2 */}
      <section className="bg-zinc-50 py-24 brutal-border-t">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 px-4">
            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">
              海报 <span className="bg-pink-500 text-white px-4 py-1 inline-block -rotate-1 shadow-brutal-sm">作品</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: '电脑对比海报', hasCarousel: 1 },
              { title: '不同预算选电脑海报', hasCarousel: 2 },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="brutal-card flex flex-col items-center text-center p-0"
              >
                {item.hasCarousel === 1 ? (
                  <div 
                    className="w-full border-b-3 border-black overflow-hidden relative group bg-white"
                    onMouseEnter={() => setCarouselHover(true)}
                    onMouseLeave={() => setCarouselHover(false)}
                  >
                    <img 
                      src={carouselImages[carouselIndex]} 
                      alt={`对比 ${carouselIndex + 1}`} 
                      className="w-full h-auto block transition-opacity duration-500"
                    />
                    {carouselHover && (
                      <>
                        <button 
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white brutal-border flex items-center justify-center hover:bg-zinc-800 transition-colors"
                        >
                          ‹
                        </button>
                        <button 
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white brutal-border flex items-center justify-center hover:bg-zinc-800 transition-colors"
                        >
                          ›
                        </button>
                      </>
                    )}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {carouselImages.map((_, idx) => (
                        <div 
                          key={idx}
                          className={`w-2 h-2 rounded-full brutal-border ${idx === carouselIndex ? 'bg-black' : 'bg-white'}`}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div 
                    className="w-full border-b-3 border-black overflow-hidden relative group bg-white"
                    onMouseEnter={() => setCarousel2Hover(true)}
                    onMouseLeave={() => setCarousel2Hover(false)}
                  >
                    <img 
                      src={carousel2Images[carousel2Index]} 
                      alt={`选电脑 ${carousel2Index + 1}`} 
                      className="w-full h-auto block transition-opacity duration-500"
                    />
                    {carousel2Hover && (
                      <>
                        <button 
                          onClick={prevImage2}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white brutal-border flex items-center justify-center hover:bg-zinc-800 transition-colors"
                        >
                          ‹
                        </button>
                        <button 
                          onClick={nextImage2}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white brutal-border flex items-center justify-center hover:bg-zinc-800 transition-colors"
                        >
                          ›
                        </button>
                      </>
                    )}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {carousel2Images.map((_, idx) => (
                        <div 
                          key={idx}
                          className={`w-2 h-2 rounded-full brutal-border ${idx === carousel2Index ? 'bg-black' : 'bg-white'}`}
                        />
                      ))}
                    </div>
                  </div>
                )}
                <div className="p-4 py-6">
                  <h3 className="text-3xl font-black">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid 3 - 新海报页面 */}
      <section className="bg-zinc-50 py-24 brutal-border-y">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 px-4">
            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">
              海报 <span className="bg-pink-500 text-white px-4 py-1 inline-block -rotate-1 shadow-brutal-sm">作品</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: '超级植物联名抽奖海报', hasCarousel: 3 },
              { title: '中网联名抽奖海报', hasCarousel: 4 },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="brutal-card flex flex-col items-center text-center p-0"
              >
                {item.hasCarousel === 3 ? (
                  <div 
                    className="w-full border-b-3 border-black overflow-hidden relative group bg-white"
                    onMouseEnter={() => setCarousel3Hover(true)}
                    onMouseLeave={() => setCarousel3Hover(false)}
                  >
                    <img 
                      src={carousel3Images[carousel3Index] || '/placeholder.png'} 
                      alt={`海报3-${carousel3Index + 1}`} 
                      className="w-full h-auto block transition-opacity duration-500"
                    />
                    {carousel3Hover && (
                      <>
                        <button 
                          onClick={prevImage3}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white brutal-border flex items-center justify-center hover:bg-zinc-800 transition-colors"
                        >
                          ‹
                        </button>
                        <button 
                          onClick={nextImage3}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white brutal-border flex items-center justify-center hover:bg-zinc-800 transition-colors"
                        >
                          ›
                        </button>
                      </>
                    )}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {carousel3Images.map((_, idx) => (
                        <div 
                          key={idx}
                          className={`w-2 h-2 rounded-full brutal-border ${idx === carousel3Index ? 'bg-black' : 'bg-white'}`}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div 
                    className="w-full border-b-3 border-black overflow-hidden relative group bg-white"
                    onMouseEnter={() => setCarousel4Hover(true)}
                    onMouseLeave={() => setCarousel4Hover(false)}
                  >
                    <img 
                      src={carousel4Images[carousel4Index] || '/placeholder.png'} 
                      alt={`海报4-${carousel4Index + 1}`} 
                      className="w-full h-auto block transition-opacity duration-500"
                    />
                    {carousel4Hover && (
                      <>
                        <button 
                          onClick={prevImage4}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white brutal-border flex items-center justify-center hover:bg-zinc-800 transition-colors"
                        >
                          ‹
                        </button>
                        <button 
                          onClick={nextImage4}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white brutal-border flex items-center justify-center hover:bg-zinc-800 transition-colors"
                        >
                          ›
                        </button>
                      </>
                    )}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {carousel4Images.map((_, idx) => (
                        <div 
                          key={idx}
                          className={`w-2 h-2 rounded-full brutal-border ${idx === carousel4Index ? 'bg-black' : 'bg-white'}`}
                        />
                      ))}
                    </div>
                  </div>
                )}
                <div className="p-4 py-6">
                  <h3 className="text-3xl font-black">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="bg-zinc-50 py-24 brutal-border-t">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 px-4">
            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">
              账号 <span className="bg-brutal-yellow text-white px-4 py-1 inline-block -rotate-1 shadow-brutal-sm">运营</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-1 gap-8 max-w-6xl mx-auto">
          {[
            { 
              title: '小黑超会玩', 
              category: '小红书账号', 
              color: 'bg-brutal-purple', 
              image: '/超会玩.png', 
              link: 'https://xhslink.com/m/AQGAxlKuNmk',
              desc: '运营周期：<b>2025.09-2026.01</b><br />负责账号的全流程运营及新媒体文案创作，每周复盘账号关键数据，提出针对性的优化方案，在职期间账号<b>涨粉5000+</b>。'
            },
            { 
              title: '小黑说数码', 
              category: '小红书账号', 
              color: 'bg-brutal-blue', 
              image: '/说数码.png', 
              link: 'https://xhslink.com/m/1fAyvvNQ2Xr',
              desc: '主导小红书"小黑说数码"账号的0-1搭建，通过竞品分析制定差异化策略，依靠自然流量账号2个月内粉丝<b>从0增至3000+</b>，产生全网播放1000w+爆款内容。'
            },
          ].map((item, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="brutal-card p-0 flex flex-col md:flex-row">
              <div className="p-8 flex-1 space-y-4 flex flex-col justify-center">
                <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold w-fit uppercase">{item.category}</span>
                <h3 className="text-3xl font-black leading-tight">{item.title}</h3>
                <p className="text-zinc-500" dangerouslySetInnerHTML={{ __html: item.desc }} />
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
                  前往账号主页 <ArrowRight size={18} />
                </a>
              </div>
              <div className={`w-full md:w-2/5 ${item.color} p-6 flex items-center justify-center border-l-3 border-black border-t-3 md:border-t-0 relative group`}>
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="brutal-card bg-white p-2 relative">
                   <img src={item.image} alt={item.title} className="max-h-64 w-auto block rounded" referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded">
                     点击跳转至账号主页
                   </div>
                </a>
              </div>
            </motion.div>
          ))}

            <div className="brutal-card p-0 flex bg-brutal-yellow">
              <div className="w-full p-6">
                <div className="bg-white p-4 space-y-4">
                  <img src="/ppt1.png" alt="PPT 1" className="w-full h-auto block" />
                  <img src="/ppt2.png" alt="PPT 2" className="w-full h-auto block" />
                </div>
              </div>
            </div>

            <motion.div whileHover={{ y: -10 }} className="brutal-card p-0 flex flex-col md:flex-row">
              <div className="p-8 flex-1 space-y-4 flex flex-col justify-center">
                <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold w-fit uppercase">高校新媒体</span>
                <h3 className="text-3xl font-black leading-tight">兰州大学小红书官方账号</h3>
                <p className="text-zinc-500">运营周期：2024.06-2025.06<br />作为<b>主负责人</b>，带领30人团队，主导账号的运营策略与内容生产，通过建立多维度的内容质量评估体系激励优质内容生产，驱动原创内容数量同比增长66%，一年内实现账号粉丝从<b>1w到2w</b>的增长。</p>
                <a href="https://xhslink.com/m/1szZgOgA9Bu" target="_blank" rel="noopener noreferrer" className="font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
                  前往账号主页 <ArrowRight size={18} />
                </a>
              </div>
              <div className="w-full md:w-2/5 bg-brutal-green p-6 flex items-center justify-center border-l-3 border-black border-t-3 md:border-t-0 relative group">
                <a href="https://xhslink.com/m/1szZgOgA9Bu" target="_blank" rel="noopener noreferrer" className="brutal-card bg-white p-2 relative">
                   <img src="/小红书.png" alt="兰州大学小红书官方账号" className="max-h-64 w-auto block rounded" referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded">
                     点击跳转至账号主页
                   </div>
                </a>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="brutal-card p-0 flex flex-col md:flex-row">
              <div className="p-8 flex-1 space-y-4 flex flex-col justify-center">
                <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-bold w-fit uppercase">高校新媒体</span>
                <h3 className="text-3xl font-black leading-tight">兰州大学微博官方账号</h3>
                <p className="text-zinc-500">运营周期：2024.06-2025.06<br />负责兰州大学官方微博的原创内容管理与创作，引入共享文档系统化管理内容创作流程，提升内容生产效率与跨团队协作能力。针对重要时间节点策划内容，发布原创内容50+条，阅读量70w+。</p>
                <a href="https://weibo.com/u/1878134457" target="_blank" rel="noopener noreferrer" className="font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
                  前往账号主页 <ArrowRight size={18} />
                </a>
              </div>
              <div className="w-full md:w-2/5 bg-brutal-red p-6 flex items-center justify-center border-l-3 border-black border-t-3 md:border-t-0 relative group">
                <a href="https://weibo.com/u/1878134457" target="_blank" rel="noopener noreferrer" className="brutal-card bg-white p-2 relative">
                   <img src="/微博.png" alt="兰州大学微博官方账号" className="max-h-64 w-auto block rounded" referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded">
                     点击跳转至账号主页
                   </div>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Photography Gallery */}
      <section className="bg-zinc-50 py-32 brutal-border-y">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader title="摄影" highlight="作品" color="bg-brutal-blue" />
          
          <div className="brutal-card p-0 overflow-hidden relative group" onMouseEnter={() => setCarousel5Hover(true)} onMouseLeave={() => setCarousel5Hover(false)}>
            <div className="aspect-[4/3] bg-zinc-100 relative overflow-hidden">
              <img 
                src={carousel5Images[carousel5Index]} 
                alt="摄影作品" 
                className="w-full h-full object-contain transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={prevImage5}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white brutal-border rounded-full flex items-center justify-center font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-100 z-10"
              >
                ←
              </button>
              <button 
                onClick={nextImage5}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white brutal-border rounded-full flex items-center justify-center font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-100 z-10"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Gallery 2 */}
      <section className="bg-zinc-50 py-32 brutal-border-t">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader title="摄影" highlight="作品" color="bg-brutal-blue" />
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="brutal-card p-0 overflow-hidden relative group" onMouseEnter={() => setCarousel6Hover(true)} onMouseLeave={() => setCarousel6Hover(false)}>
              <div className="aspect-[3/4] bg-zinc-100 relative overflow-hidden">
                <img 
                  src={carousel6Images[carousel6Index]} 
                  alt="摄影作品 1" 
                  className="w-full h-full object-contain transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={prevImage6}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white brutal-border rounded-full flex items-center justify-center font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-100 z-10"
                >
                  ←
                </button>
                <button 
                  onClick={nextImage6}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white brutal-border rounded-full flex items-center justify-center font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-100 z-10"
                >
                  →
                </button>
              </div>
            </div>
            <div className="brutal-card p-0 overflow-hidden relative group" onMouseEnter={() => setCarousel7Hover(true)} onMouseLeave={() => setCarousel7Hover(false)}>
              <div className="aspect-[3/4] bg-zinc-100 relative overflow-hidden">
                <img 
                  src={carousel7Images[carousel7Index]} 
                  alt="摄影作品 2" 
                  className="w-full h-full object-contain transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={prevImage7}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white brutal-border rounded-full flex items-center justify-center font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-100 z-10"
                >
                  ←
                </button>
                <button 
                  onClick={nextImage7}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white brutal-border rounded-full flex items-center justify-center font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-100 z-10"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Call to action */}
      <div className="brutal-border-t" />
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-20">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-display font-black inline-flex items-center gap-2">
            感谢观看
            <span className="text-4xl">:)</span>
          </h2>
        </div>
      </section>
    </div>
  );
};

const WorkGallery = ({ title, category }: { title: string, category: string }) => {
  return (
    <div className="pt-40 pb-20 max-w-7xl mx-auto px-6">
      <SectionHeader title={title} highlight="作品" color="bg-brutal-blue" />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="brutal-card p-0 overflow-hidden group"
          >
            <div className="aspect-video bg-zinc-100 border-b-3 border-black relative overflow-hidden">
              <img 
                src="/我的照片关于我.jpg" 
                alt="Work" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="brutal-button-white scale-90">View Project</button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-black">{category} Project #{i}</h3>
                <span className="text-xs font-bold bg-zinc-100 px-2 py-1 rounded border border-black">2024</span>
              </div>
              <p className="text-sm text-zinc-500">A detail description of this creative project, showcasing problem-solving and artistry.</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const AboutSection = () => (
  <div className="pt-40 pb-20 max-w-7xl mx-auto px-6 space-y-20">
    <SectionHeader title="About" highlight="Me" color="bg-brutal-yellow" />
    <div className="grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-1">
        <div className="brutal-card aspect-[4/5] bg-brutal-red p-0 overflow-hidden sticky top-32">
          <img 
            src="/我的照片.jpg" 
            alt="Portrait" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      <div className="lg:col-span-2 space-y-12">
        <div className="space-y-6">
          <h3 className="text-4xl font-display font-black">Building digital experiences with a twist.</h3>
          <p className="text-xl text-zinc-600 leading-relaxed">
            I am a multi-disciplinary designer specializing in web, video and photography. With over 15 years in the creative industry, I've worked with global brands to boutique startups.
          </p>
          <p className="text-xl text-zinc-600 leading-relaxed">
            My philosophy is simple: Design should be bold, functional, and tell a story that resonates.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="brutal-card p-8 bg-brutal-blue text-white">
            <h4 className="text-2xl font-black mb-4">Education</h4>
            <ul className="space-y-4">
              <li>
                <p className="font-bold">Masters in Interaction Design</p>
                <p className="text-sm opacity-80">New York School of Arts (2010 - 2012)</p>
              </li>
              <li>
                <p className="font-bold">Bachelor of Visual Communications</p>
                <p className="text-sm opacity-80">RMIT University (2006 - 2009)</p>
              </li>
            </ul>
          </div>
          <div className="brutal-card p-8 bg-black text-white">
            <h4 className="text-2xl font-black mb-4">Skills</h4>
            <div className="flex flex-wrap gap-2 text-sm">
              {['React', 'UI/UX', 'Video Editing', 'Motion Graphics', 'Photography', 'Brand Strategy', 'Account Growth'].map(skill => (
                <span key={skill} className="bg-zinc-800 px-3 py-1 rounded">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('HOME');

  const renderContent = () => {
    switch (activeTab) {
      case 'HOME': return <HomeView />;
      case 'ABOUT': return <AboutSection />;
      case 'VIDEO': return <WorkGallery title="Video" category="Video Production" />;
      case 'POSTER': return <WorkGallery title="Poster" category="Graphic Design" />;
      case 'OPERATION': return <WorkGallery title="Social Media" category="Account Management" />;
      case 'PHOTO': return <WorkGallery title="摄影" category="视觉艺术" />;
      default: return <HomeView />;
    }
  };

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-brutal-bg selection:bg-brutal-yellow selection:text-black font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="relative z-10 w-full overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Back to top button */}
      <div className="fixed bottom-8 right-8 z-40 hidden md:flex flex-col gap-4">
          <motion.button
            whileHover={{ scale: 1.1, x: -5 }}
            className="w-12 h-12 brutal-border rounded-xl bg-brutal-purple font-black flex items-center justify-center shadow-brutal-sm hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ChevronUp size={24} />
          </motion.button>
      </div>

      <footer className="py-12 border-t-3 border-black text-center mt-20">
        <p className="font-bold text-zinc-500">我是牛月，很高兴遇见你！</p>
      </footer>
    </div>
  );
}
