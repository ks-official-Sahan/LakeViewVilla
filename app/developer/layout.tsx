// The developer portfolio keeps its own older look and providers.
import { AudioProvider } from "@/context/AudioContext";
import { ThemeProvider } from "@/components/theme/theme-provider";

export default function DeveloperLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider enableSystem attribute="class" defaultTheme="light">
      <AudioProvider>{children}</AudioProvider>
    </ThemeProvider>
  );
}
