<section>
		<div class="preview">
			<h3>Instrumenten lijst preview</h3>
			<p>Instrumenten lijst word ingeladen</p>
            <a href="/">Bekijk alles</a>
		</div>

		<div class="damage">
			<h3>Schade lijst</h3>
			<p>Schade lijst word ingeladen</p>
            <a href="">Bekijk alles</a>
		</div>

		<div class="actions">
			<h3>Actie lijst</h3>
			<p>Actie lijst word ingeladen</p>
            <a href="">Bekijk alles</a>
		</div>
	</section>

<style>
	section {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: var(--space-lg);
	}

	.preview {
		grid-column: 1 / -1;
		background-color: var(--neutral-faint-grey);
		padding: var(--space-lg);
		border-radius: 1em;
        min-height: 15em;
	}

	.damage {
		background-color: var(--neutral-faint-grey);
		padding: var(--space-lg);
		border-radius: 1em;
        min-height: 15em;
	}

	.actions {
		background-color: var(--neutral-faint-grey);
		padding: var(--space-lg);
		border-radius: 1em;
        min-height: 15em;
	}
</style>