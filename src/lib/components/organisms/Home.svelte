<section>
	<article>
		<h3>Instrumenten lijst preview</h3>
		<p>Instrumenten lijst word ingeladen</p>

		<div>
			{#each Array(16) as _}
				<span></span>
			{/each}
		</div>

		<a href="/">Bekijk alles</a>
	</article>

	<article>
		<h3>Schade lijst</h3>
		<p>Schade lijst word ingeladen</p>

		<div>
			{#each Array(4) as _}
				<span></span>
			{/each}
		</div>

		<a href="">Bekijk alles</a>
	</article>

	<article>
		<h3>Actie lijst</h3>
		<p>Actie lijst word ingeladen</p>

		<div>
			{#each Array(4) as _}
				<span></span>
			{/each}
		</div>

		<a href="">Bekijk alles</a>
	</article>
</section>

<style>
	section {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-lg);
		width: min(100% - var(--space-xl), 52rem);
		margin: var(--space-xl) auto;
		padding: var(--space-xl);
		border-radius: 1rem;
		background: var(--neutral-faint-grey);
	}

	article {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		min-height: 11rem;
		padding: var(--space-md);
		border-radius: 1rem;
		background: var(--primary-lightest);
		box-shadow: 0 2px 3px rgb(0 0 0 / 16%);
	}

	a {
		align-self: flex-end;
		color: var(--color-text);
	}

	p{
		color: var(--color-text);
	}

	article:first-child {
		grid-column: 1 / -1;
	}

	article > div {
		display: grid;
		gap: var(--space-xs);
		margin-block: var(--space-xs) auto;
	}

	article:first-child > div {
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-sm);
		padding: var(--space-sm);
	}

	article > div span {
		display: block;
		height: 0.7rem;
		border-radius: 0.25rem;
		background: var(--primary-light);
	}

	article:not(:first-child) > div span:nth-child(2) {
		width: 85%;
	}

	article:not(:first-child) > div span:nth-child(3) {
		width: 70%;
	}

	article:not(:first-child) > div span:nth-child(4) {
		width: 90%;
	}

	@media (max-width: 40rem) {
		section {
			grid-template-columns: 1fr;
			padding: var(--space-md);
		}

		article:first-child {
			grid-column: auto;
		}
	}
</style>