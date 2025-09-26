import Header from '@/components/header';
import WashroomList from '@/components/washroom-list';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-6xl gap-2">
          <h1 className="font-headline text-3xl font-semibold">Washroom Locator</h1>
          <p className="text-muted-foreground">Find and report issues in campus washrooms.</p>
        </div>
        <div className="mx-auto w-full max-w-6xl">
            <WashroomList />
        </div>
      </main>
    </div>
  );
}
