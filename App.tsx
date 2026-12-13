import { useEffect, useMemo, useState } from "react";
import {
  Plus, Heart, Send, House, Clapperboard, Search, UserRound,
  MessageCircle, Repeat2, Bookmark, MoreHorizontal, LockKeyhole,
  Sun, Moon, Monitor, Grid3X3, Camera, Settings, Check, X,
  Bell, ArrowLeft, ImagePlus, ShieldCheck
} from "lucide-react";

type Tab = "home" | "reels" | "messages" | "search" | "profile";
type Theme = "light" | "dark" | "system";

const stories = [
  { name: "Your story", image: "", own: true },
  { name: "alex.design", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop" },
  { name: "mia.rose", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop" },
  { name: "ryan.jpg", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop" },
  { name: "sara.v", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&h=120&fit=crop" }
];

const posts = [
  {
    user: "alex.design", location: "Amalfi Coast", avatar: stories[1].image,
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1100&auto=format&fit=crop",
    likes: 2481, comments: 128, caption: "A little blue escape. Saving this view forever. 🌊", time: "2 hours ago"
  },
  {
    user: "mia.rose", location: "Blue hour", avatar: stories[2].image,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1100&auto=format&fit=crop",
    likes: 984, comments: 42, caption: "Chasing quiet moments and ocean air.", time: "5 hours ago"
  }
];

function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("softinsta-theme") as Theme) || "system");
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  const [liked, setLiked] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [following, setFollowing] = useState<string[]>([]);
  const [privateAccount, setPrivateAccount] = useState(true);
  const [hideSeen, setHideSeen] = useState(true);
  const [hideOnline, setHideOnline] = useState(true);
  const [hideTyping, setHideTyping] = useState(false);
  const [hideStoryView, setHideStoryView] = useState(true);
  const [ghostMode, setGhostMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [profileName, setProfileName] = useState("softinsta_user");
  const [bio, setBio] = useState("Creating moments ✨\\nWelcome to my Softinsta.");
  const [editing, setEditing] = useState(false);
  const [query, setQuery] = useState("");

  const dark = theme === "dark" || (theme === "system" && systemDark);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("softinsta-theme", theme);
  }, [dark, theme]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(media.matches);
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  const toggleIn = (arr: number[], n: number, setter: (v: number[]) => void) =>
    setter(arr.includes(n) ? arr.filter(x => x !== n) : [...arr, n]);

  const navItems = useMemo(() => [
    { id: "home" as Tab, label: "Home", Icon: House },
    { id: "reels" as Tab, label: "Reels", Icon: Clapperboard },
    { id: "messages" as Tab, label: "Messages", Icon: Send },
    { id: "search" as Tab, label: "Search", Icon: Search },
    { id: "profile" as Tab, label: "Profile", Icon: UserRound }
  ], []);

  const follow = (name: string) =>
    setFollowing(old => old.includes(name) ? old.filter(x => x !== name) : [...old, name]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-button" aria-label="Create post" onClick={() => alert("Create post demo — connect media upload in the next build.")}><Plus /></button>
        <button className="wordmark" onClick={() => setTab("home")}>softinsta<span className="brand-dot">.</span></button>
        <div className="top-actions">
          <button className="icon-button" aria-label="Notifications" onClick={() => setTab("messages")}><Bell /></button>
          <button className="icon-button" aria-label="Settings" onClick={() => setShowSettings(true)}><Settings /></button>
        </div>
      </header>

      {tab === "home" && <main className="feed-page">
        <div className="stories-row">
          {stories.map((s, i) => <button className="story" key={s.name} onClick={() => alert(`${s.name} story demo`)}>
            <span className={`story-ring ${i === 0 ? "own-ring" : ""}`}>
              {s.own ? <span className="story-placeholder"><Camera /></span> : <img src={s.image} alt="" />}
              {s.own && <span className="story-plus"><Plus size={15}/></span>}
            </span>
            <span className="story-name">{s.name}</span>
          </button>)}
        </div>
        <div className="feed-tabs"><button className="selected">For you</button><button>Following</button></div>
        {posts.map((post, i) => <article className="post-card" key={post.user}>
          <div className="post-header">
            <img className="avatar" src={post.avatar} alt="" />
            <div className="post-user"><strong>{post.user}</strong><span>{post.location}</span></div>
            <button className="follow-button" onClick={() => follow(post.user)}>{following.includes(post.user) ? "Following" : "Follow"}</button>
            <button className="icon-button small"><MoreHorizontal /></button>
          </div>
          <img className="post-image" src={post.image} alt="Post" />
          <div className="post-actions">
            <div className="action-group">
              <button className={`icon-button ${liked.includes(i) ? "liked" : ""}`} onClick={() => toggleIn(liked, i, setLiked)}><Heart fill={liked.includes(i) ? "currentColor" : "none"}/></button>
              <button className="icon-button" onClick={() => alert("Comments demo")}><MessageCircle /></button>
              <button className="icon-button" onClick={() => alert("Repost demo")}><Repeat2 /></button>
              <button className="icon-button"><Send /></button>
            </div>
            <button className={`icon-button ${saved.includes(i) ? "saved" : ""}`} onClick={() => toggleIn(saved, i, setSaved)}><Bookmark fill={saved.includes(i) ? "currentColor" : "none"}/></button>
          </div>
          <div className="post-copy"><strong>{(post.likes + (liked.includes(i) ? 1 : 0)).toLocaleString()} likes</strong><p><b>{post.user}</b> {post.caption}</p><button className="muted-link">View all {post.comments} comments</button><span className="post-time">{post.time}</span></div>
        </article>)}
      </main>}

      {tab === "profile" && <main className="profile-page">
        <div className="profile-heading">
          <div className="profile-handle">{privateAccount && <LockKeyhole size={18}/>}<strong>{profileName}</strong><button className="plain-button">⌄</button></div>
          <div className="profile-top-actions"><button className="icon-button" onClick={() => setShowSettings(true)}><Settings/></button><button className="icon-button"><MoreHorizontal/></button></div>
        </div>
        <section className="profile-summary">
          <div className="profile-photo-wrap"><div className="profile-photo"><UserRound size={42}/></div><button className="photo-add" onClick={() => setEditing(true)}><Plus size={17}/></button></div>
          <div className="stats"><div><strong>12</strong><span>posts</span></div><div><strong>1.2K</strong><span>followers</span></div><div><strong>350</strong><span>following</span></div></div>
        </section>
        <div className="bio-block"><strong>{profileName}</strong><p>{bio}</p></div>
        <div className="profile-buttons"><button onClick={() => setEditing(true)}>Edit profile</button><button onClick={() => alert("Profile link copied in full app build.")}>Share profile</button><button className="square-button" onClick={() => setShowSettings(true)}><Settings size={19}/></button></div>
        <section className="suggestions">
          <div className="section-heading"><strong>Follow some accounts to get started</strong><button>See all</button></div>
          <div className="suggestion-row">
            {stories.slice(1, 5).map(s => <div className="suggestion-card" key={s.name}>
              <button className="dismiss" aria-label="Dismiss"><X size={16}/></button>
              <img src={s.image} alt="" />
              <strong>{s.name}</strong><span>Suggested for you</span>
              <button className="primary-button" onClick={() => follow(s.name)}>{following.includes(s.name) ? "Following" : "Follow"}</button>
            </div>)}
          </div>
        </section>
        <div className="profile-tabs"><button className="active"><Grid3X3/></button><button><Clapperboard/></button><button><Repeat2/></button><button><Camera/></button></div>
        <section className="complete-profile"><h2>Complete your profile</h2><p>2 of 4 complete</p><div className="complete-grid"><div><UserRound/><strong>Add your name</strong><button onClick={() => setEditing(true)}>Add name</button></div><div><Camera/><strong>Add a profile photo</strong><button onClick={() => setEditing(true)}>Add photo</button></div></div></section>
      </main>}

      {tab === "reels" && <main className="placeholder-page"><Clapperboard size={42}/><h2>Reels</h2><p>Your short-video feed will appear here.</p></main>}
      {tab === "messages" && <main className="placeholder-page"><Send size={42}/><h2>Messages</h2><p>Your conversations will appear here.</p><div className="privacy-note">Privacy settings are available from your profile settings.</div></main>}
      {tab === "search" && <main className="search-page"><h2>Explore</h2><div className="search-box"><Search/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search people and posts"/></div><div className="explore-grid">{posts.concat(posts).map((p, i) => <img key={i} src={p.image} alt="Explore post"/>)}</div></main>}

      <nav className="floating-nav" aria-label="Main navigation">
        {navItems.map(({ id, label, Icon }) => <button key={id} className={`nav-item ${tab === id ? "active" : ""}`} aria-label={label} aria-current={tab === id ? "page" : undefined} onClick={() => setTab(id)}><Icon size={25} strokeWidth={2.1}/></button>)}
      </nav>

      {showSettings && <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
        <section className="settings-sheet" onClick={e => e.stopPropagation()}>
          <div className="sheet-head"><h2>Settings & privacy</h2><button className="icon-button" onClick={() => setShowSettings(false)}><X/></button></div>
          <h3>Appearance</h3>
          <div className="theme-options">
            {([{id:"light",label:"Light",Icon:Sun},{id:"dark",label:"Dark",Icon:Moon},{id:"system",label:"System",Icon:Monitor}] as const).map(t => <button className={theme === t.id ? "chosen" : ""} onClick={() => setTheme(t.id)} key={t.id}><t.Icon size={18}/>{t.label}{theme === t.id && <Check size={16}/>}</button>)}
          </div>
          <h3>Privacy controls</h3>
          <Setting label="Hide Seen" description="Hide read receipts in Softinsta chats" value={hideSeen} change={setHideSeen}/>
          <Setting label="Hide Online" description="Hide your online presence" value={hideOnline} change={setHideOnline}/>
          <Setting label="Hide Typing" description="Hide your typing indicator" value={hideTyping} change={setHideTyping}/>
          <Setting label="Hide Story View" description="Privacy preference for Softinsta stories" value={hideStoryView} change={setHideStoryView}/>
          <Setting label="Private Account" description="Approve follow requests" value={privateAccount} change={setPrivateAccount}/>
          <Setting label="Ghost Mode" description="Limit your activity visibility" value={ghostMode} change={setGhostMode}/>
          <p className="settings-footnote"><ShieldCheck size={15}/> Demo controls only. Backend enforcement is required before these privacy features are effective.</p>
        </section>
      </div>}

      {editing && <div className="modal-backdrop" onClick={() => setEditing(false)}><section className="edit-sheet" onClick={e => e.stopPropagation()}><div className="sheet-head"><h2>Edit profile</h2><button className="icon-button" onClick={() => setEditing(false)}><X/></button></div><label>Username<input value={profileName} onChange={e => setProfileName(e.target.value)}/></label><label>Bio<textarea value={bio} onChange={e => setBio(e.target.value)}/></label><button className="primary-button" onClick={() => setEditing(false)}>Save changes</button></section></div>}
    </div>
  );
}

function Setting({label, description, value, change}: {label:string;description:string;value:boolean;change:(v:boolean)=>void}) {
  return <div className="setting-row"><div><strong>{label}</strong><span>{description}</span></div><button className={`switch ${value ? "on" : ""}`} role="switch" aria-checked={value} onClick={() => change(!value)}><i/></button></div>;
}

export default App;
