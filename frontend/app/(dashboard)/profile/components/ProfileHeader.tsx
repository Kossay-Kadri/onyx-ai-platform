import { Camera, Share2, ThumbsUp, Eye, Download, MapPin, Link as LinkIcon, Facebook, Instagram, Twitter, Smartphone, Save } from 'lucide-react';
import { toast } from 'sonner';
import clsx from 'clsx';
import { useState, useRef } from 'react';

interface ProfileHeaderProps {
    profile: any;
    setProfile: (p: any) => void;
}

export default function ProfileHeader({ profile, setProfile }: ProfileHeaderProps) {
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(124);

    // Reposition State
    const [repositionMode, setRepositionMode] = useState(false);
    const [coverPosition, setCoverPosition] = useState({ x: 50, y: 50 });
    const dragRef = useRef<{ startX: number, startY: number, startPosX: number, startPosY: number } | null>(null);



    // File Refs
    const coverRef = useRef<HTMLInputElement>(null);
    const avatarRef = useRef<HTMLInputElement>(null);

    const handleShare = () => {
        navigator.clipboard.writeText(`https://onyx-ai.com/u/${profile.name.toLowerCase().replace(' ', '-')}`);
        toast.success('Profile link copied to clipboard');
    };

    const handleLike = () => {
        if (!liked) {
            setLikesCount(p => p + 1);
            setLiked(true);
            toast.success('You liked this profile!');
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'cover' | 'avatar') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfile({ ...profile, [field]: reader.result as string });
                if (field === 'cover') {
                    setRepositionMode(true);
                    toast.info('Drag to reposition cover, then click Save.');
                } else {
                    toast.success('Profile photo updated!');
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const startDrag = (e: React.MouseEvent) => {
        if (!repositionMode) return;
        dragRef.current = {
            startX: e.clientX,
            startY: e.clientY,
            startPosX: coverPosition.x,
            startPosY: coverPosition.y
        };
    };

    const onDrag = (e: React.MouseEvent) => {
        if (!dragRef.current || !repositionMode) return;
        const deltaX = (e.clientX - dragRef.current.startX) / 5; // Sensitivity factor
        const deltaY = (e.clientY - dragRef.current.startY) / 5;

        let newX = dragRef.current.startPosX - deltaX;
        let newY = dragRef.current.startPosY - deltaY;

        // Clamp
        newX = Math.max(0, Math.min(100, newX));
        newY = Math.max(0, Math.min(100, newY));

        setCoverPosition({ x: newX, y: newY });
    };

    const stopDrag = () => {
        dragRef.current = null;
    };

    const isDefaultCover = !profile.cover || profile.cover.includes('unsplash');



    return (
        <div className="relative mb-24 group">
            {/* Hidden Inputs */}
            <input
                type="file"
                ref={coverRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'cover')}
            />
            <input
                type="file"
                ref={avatarRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'avatar')}
            />

            {/* Banner Image */}
            <div
                className={clsx(
                    "h-64 w-full rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 relative overflow-hidden group/banner select-none",
                    repositionMode ? "cursor-move ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                )}
                onMouseDown={startDrag}
                onMouseMove={onDrag}
                onMouseUp={stopDrag}
                onMouseLeave={stopDrag}
            >
                <div
                    className={clsx(
                        "absolute inset-0 bg-cover transition-all",
                        isDefaultCover ? "opacity-40 mix-blend-overlay bg-center" : ""
                    )}
                    style={{
                        backgroundImage: `url('${profile.cover || 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop'}')`,
                        backgroundPosition: `${coverPosition.x}% ${coverPosition.y}%`
                    }}
                ></div>

                {repositionMode ? (
                    <button
                        onClick={() => { setRepositionMode(false); toast.success('Cover position saved!'); }}
                        className="absolute bottom-4 right-4 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg font-bold transition-all flex items-center gap-2 z-20"
                    >
                        <Save className="w-4 h-4" /> Save Position
                    </button>
                ) : (
                    <button
                        onClick={() => coverRef.current?.click()}
                        className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-lg backdrop-blur-sm transition-all opacity-0 group-hover/banner:opacity-100 flex items-center gap-2 text-sm z-10"
                    >
                        <Camera className="w-4 h-4" /> Change Cover
                    </button>
                )}
            </div>

            {/* Profile Info Card (Floating) */}
            <div className="absolute -bottom-20 left-6 right-6 md:left-10 md:right-10 flex flex-col md:flex-row items-end md:items-center justify-between gap-4">

                <div className="flex items-end gap-6">
                    {/* Avatar */}
                    <div className="relative group/avatar">
                        <div className="w-32 h-32 rounded-full border-4 border-background bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center text-4xl font-bold text-white shadow-xl overflow-hidden relative">
                            {profile.avatar ? (
                                <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                            ) : (
                                profile.name.split(' ').map((n: string) => n[0]).join('')
                            )}

                            {/* Avatar Overlay */}
                            <button
                                onClick={() => avatarRef.current?.click()}
                                className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity cursor-pointer"
                            >
                                <Camera className="w-8 h-8 text-white/90" />
                            </button>
                        </div>
                        <div className="absolute bottom-2 right-2 w-6 h-6 bg-emerald-500 border-4 border-background rounded-full" title="Open for Work"></div>
                    </div>

                    {/* Name & Title */}
                    <div className="mb-2">
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            {profile.name}
                            <span className="text-xs font-normal px-2 py-0.5 bg-primary/20 text-primary rounded-full border border-primary/20">PRO</span>
                        </h1>
                        <p className="text-muted-foreground text-lg">{profile.major} Student at {profile.university}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {profile.location}</span>
                            <a href={`https://${profile.website || 'onyx-ai.com'}`} className="flex items-center gap-1 hover:text-primary transition-colors"><LinkIcon className="w-3 h-3" /> {profile.website || 'onyx-ai.com'}</a>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 mb-2">
                    <div className="flex items-center gap-4 mr-4 px-4 py-2 bg-secondary/50 backdrop-blur-sm rounded-full border border-border/50">
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground" title="Profile Views">
                            <Eye className="w-4 h-4" />
                            <span className="font-mono font-medium text-white">1.2k</span>
                        </div>
                        <div className="w-px h-4 bg-border/50"></div>
                        <button onClick={handleLike} className={clsx("flex items-center gap-1.5 text-sm transition-colors", liked ? "text-pink-500" : "text-muted-foreground hover:text-white")}>
                            <ThumbsUp className={clsx("w-4 h-4", liked && "fill-current")} />
                            <span className="font-mono font-medium">{likesCount}</span>
                        </button>
                    </div>

                    {/* Social Actions */}
                    <div className="flex items-center gap-2">
                        {profile.github && (
                            <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/50 hover:bg-white hover:text-black transition-all text-white border border-border/50 backdrop-blur-sm">
                                <span className="sr-only">GitHub</span>
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                            </a>
                        )}
                        {profile.linkedin && (
                            <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/50 hover:bg-[#0077b5] hover:text-white transition-all text-white border border-border/50 backdrop-blur-sm">
                                <span className="sr-only">LinkedIn</span>
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                        )}
                        {profile.twitter && (
                            <a href={`https://twitter.com/${profile.twitter}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/50 hover:bg-black hover:text-white transition-all text-white border border-border/50 backdrop-blur-sm">
                                <Twitter className="w-4 h-4" />
                            </a>
                        )}
                        {profile.facebook && (
                            <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/50 hover:bg-[#1877F2] hover:text-white transition-all text-white border border-border/50 backdrop-blur-sm">
                                <Facebook className="w-4 h-4" />
                            </a>
                        )}
                        {profile.instagram && (
                            <a href={`https://instagram.com/${profile.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/50 hover:bg-[#E4405F] hover:text-white transition-all text-white border border-border/50 backdrop-blur-sm">
                                <Instagram className="w-4 h-4" />
                            </a>
                        )}
                        {profile.whatsapp && (
                            <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/50 hover:bg-[#25D366] hover:text-white transition-all text-white border border-border/50 backdrop-blur-sm">
                                <Smartphone className="w-4 h-4" />
                            </a>
                        )}
                        <button className="btn-secondary rounded-full" onClick={handleShare}>
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
