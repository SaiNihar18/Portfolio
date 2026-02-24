import SocialIcons from "@/components/SocialIcons";

const Footer = () => {
  return (
    <footer className="border-t-[3px] border-foreground dark:border-border bg-card">
      <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col items-center gap-4">
        <h3 className="font-serif text-xl text-card-foreground">Sai Nihar Kunala</h3>
        <p className="text-sm text-muted-foreground">Data Science · Machine Learning Enthusiast</p>
        <SocialIcons />
        <p className="text-xs text-muted-foreground mt-2">
          © {new Date().getFullYear()} Sai Nihar Kunala. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
