export default function RootLayout({
	children
}: {children: React.ReactNode;})
{
	return (
		<body>
			<div className="w-full">Second Layout</div>
			{children}
		</body>
	)
}