<script lang="ts">
    import type { PageProps } from './$types';
    import Dashboard from "./Dashboard.svelte";
    
    let { data }: PageProps = $props();

</script>

<section class="container" >
	<div class="left-side-panel">
		<div class="section-tab">
            <button aria-label="home" class="btn reactive-btn icon-btn">
                <span class="icon icon-home"></span>
            </button>
        </div>
	</div>
	<div class="right-side-panel">
        <Dashboard customers={data.customers} />
	</div>
</section>

<style>
    .container {
        display: grid;        
        grid-template-columns: 4rem 1fr;
        height: 100%;
        
    }
    .left-side-panel {
        display: flex;
        flex-direction: column;
        align-items: center;
        border-right: 2px solid var(--color-shadow);
        /* box-shadow: 1px 0px 3px 1px var(--color-shadow); */
        padding: 0.5rem;
    }
    .right-side-panel {
        /* border: 1px solid black; */
    }    

</style>