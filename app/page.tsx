import InfiniteGallery from '@/components/InfiniteGallery';

export default function Home() {
	const sampleImages = [
		{ src: '/IMG_0421.PNG', alt: 'Image 1' },
		{ src: '/IMG_0422.jpg', alt: 'Image 2' },
		{ src: '/IMG_0423.PNG', alt: 'Image 3' },
		{ src: '/IMG_0424.PNG', alt: 'Image 4' },
		{ src: '/IMG_0425.jpg', alt: 'Image 5' },
		{ src: '/IMG_0426.jpg', alt: 'Image 6' },
		{ src: '/IMG_0427.jpg', alt: 'Image 7' },
		{ src: '/ScreenRecording_11-27-2025%2010-55-55_1.mov', alt: 'Video 1' },
	];

	return (
		<main className="min-h-screen ">
			<InfiniteGallery
				images={sampleImages}
				speed={1.2}
				zSpacing={3}
				visibleCount={12}
				falloff={{ near: 0.8, far: 14 }}
				className="h-screen w-full rounded-lg overflow-hidden"
			/>
			<div className="h-screen inset-0 pointer-events-none fixed flex items-center justify-center text-center px-3 mix-blend-exclusion text-white">
				<h1 className="font-serif text-4xl md:text-7xl tracking-tight">
					<span className="italic">Happy birthday;</span> SBK naiye🐶
				</h1>
			</div>

			<div className="text-center fixed bottom-10 left-0 right-0 font-mono uppercase text-[11px] font-semibold">
				<p>Use mouse wheel, arrow keys, or touch to navigate</p>
				<p className=" opacity-60">
					Auto-play resumes after 3 seconds of inactivity
				</p>
			</div>
		</main>
	);
}
