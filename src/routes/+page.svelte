<section class="container" >
	<div class="left-side-panel">
		left
	</div>
	<div class="right-side-panel">
	right
	</div>
</section>

<style>
    .container {
        display: grid;        
        grid-template-columns: 5rem 1fr;
        height: 100%;
    }
    .left-side-panel {
        border-right: 1px solid var(--color-shadow);
    }
    .right-side-panel {
        /* border: 1px solid black; */
    }    

</style>