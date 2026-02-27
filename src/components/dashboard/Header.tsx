const Header = () => {
  return (
    <header className="flex items-center justify-between px-8 py-5">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <div className="grid grid-cols-2 gap-[3px]">
            <div className="w-[6px] h-[6px] rounded-sm bg-primary" />
            <div className="w-[6px] h-[6px] rounded-sm bg-primary" />
            <div className="w-[6px] h-[6px] rounded-sm bg-primary" />
            <div className="w-[6px] h-[6px] rounded-sm bg-primary" />
          </div>
          <span className="text-xl font-semibold text-foreground ml-1.5">
            DigiSpace
          </span>
        </div>
      </div>
      <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden border-2 border-border">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
          alt="User avatar"
          className="w-full h-full object-cover"
        />
      </div>
    </header>
  );
};

export default Header;
