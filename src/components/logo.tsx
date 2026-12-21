import Image from 'next/image';

export function LogoHeader() {
  return (
    <div className="flex items-center gap-2">
      <Image
        src="/my-logo-white.png"
        alt="EvooMade Icon"
        width={32}
        height={32}
        className="h-8 w-8"
      />
      <span className="font-headline text-xl font-bold">
        <span className="text-white">Evoo</span>
        <span className="text-white">Made</span>
      </span>
    </div>
  );
}

export function LogoFooter() {
  return (
    <div className="flex items-center gap-2">
      <Image
        src="/icon.png"
        alt="EvooMade Icon"
        width={32}
        height={32}
        className="h-8 w-8"
      />
      <span className="font-headline text-xl font-bold">
        <span className="text-primary">Evoo</span>
        <span className="text-black">Made</span>
      </span>
    </div>
  );
}

export function LogoWhite() {
  return (
    <div className="flex items-center gap-2">
      <Image
        src="/my-logo-white.png"
        alt="EvooMade Icon"
        width={32}
        height={32}
        className="h-8 w-8"
      />
      <span className="font-headline text-xl font-bold">
        <span className="text-white">Evoo</span>
        <span className="text-white">Made</span>
      </span>
    </div>
  );
}
