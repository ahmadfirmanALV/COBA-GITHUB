const app = document.createElement("div");
app.className = "app";

app.innerHTML = `
	<header class="header">
		<h1>Halaman Sederhana</h1>
		<nav>
			<a href="#beranda">Beranda</a>
			<a href="#tentang">Tentang</a>
			<a href="#kontak">Kontak</a>
		</nav>
	</header>

	<main>
		<section id="beranda" class="hero">
			<p class="label">SELAMAT DATANG</p>
			<h2>Website sederhana dengan JavaScript</h2>
			<p class="description">
				Tampilan bersih dan ringan untuk memulai project kamu.
			</p>
			<button id="startButton" type="button">Mulai Sekarang</button>
		</section>

		<section id="tentang" class="cards">
			<article class="card">
				<h3>Mudah</h3>
				<p>Struktur sederhana sehingga mudah dipahami dan dikembangkan.</p>
			</article>
			<article class="card">
				<h3>Ringan</h3>
				<p>Tidak membutuhkan library tambahan untuk menampilkan halaman.</p>
			</article>
			<article class="card">
				<h3>Responsif</h3>
				<p>Tetap nyaman dilihat pada layar komputer maupun handphone.</p>
			</article>
		</section>

		<section id="kontak" class="contact">
			<h2>Siap untuk mulai?</h2>
			<p id="message">Klik tombol di atas untuk menampilkan pesan.</p>
		</section>
	</main>

	<footer>© 2026 Halaman Sederhana</footer>
`;

const style = document.createElement("style");
style.textContent = `
	* { box-sizing: border-box; }
	body {
		margin: 0;
		font-family: Arial, sans-serif;
		color: #263238;
		background: #f4f6f8;
	}
	.app { min-height: 100vh; }
	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 20px 8%;
		background: #ffffff;
		border-bottom: 1px solid #e0e5e8;
	}
	.header h1 { margin: 0; font-size: 22px; color: #1565c0; }
	nav { display: flex; gap: 22px; }
	nav a { color: #455a64; text-decoration: none; }
	nav a:hover { color: #1565c0; }
	main { max-width: 1000px; margin: 0 auto; padding: 70px 24px 30px; }
	.hero { text-align: center; }
	.label { margin: 0 0 12px; color: #1565c0; font-size: 13px; font-weight: bold; letter-spacing: 1px; }
	.hero h2 { max-width: 650px; margin: 0 auto 16px; font-size: 42px; line-height: 1.15; }
	.description { margin: 0 auto 28px; color: #607d8b; font-size: 18px; }
	button {
		border: 0;
		border-radius: 6px;
		padding: 13px 22px;
		color: #ffffff;
		background: #1565c0;
		font-size: 15px;
		cursor: pointer;
	}
	button:hover { background: #0d47a1; }
	.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 70px; }
	.card { padding: 24px; background: #ffffff; border: 1px solid #e0e5e8; border-radius: 6px; }
	.card h3 { margin: 0 0 10px; color: #1565c0; }
	.card p, .contact p { margin: 0; color: #607d8b; line-height: 1.6; }
	.contact { margin-top: 60px; padding: 32px; text-align: center; background: #e3f2fd; border-radius: 6px; }
	.contact h2 { margin: 0 0 10px; }
	footer { padding: 24px; text-align: center; color: #78909c; font-size: 14px; }
	@media (max-width: 650px) {
		.header { align-items: flex-start; flex-direction: column; gap: 14px; }
		nav { gap: 14px; font-size: 14px; }
		main { padding-top: 48px; }
		.hero h2 { font-size: 32px; }
		.cards { grid-template-columns: 1fr; margin-top: 48px; }
	}
`;

document.head.appendChild(style);
document.body.appendChild(app);

document.getElementById("startButton").addEventListener("click", () => {
	document.getElementById("message").textContent = "Terima kasih, project kamu siap dikembangkan!";
	document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
});
