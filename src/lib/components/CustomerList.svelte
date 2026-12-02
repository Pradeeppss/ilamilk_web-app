<script lang="ts">
	import type { Customer } from "#lib/types.ts";
    import Modal from "./Modal.svelte";

    type Props = {
        list: Customer[]
    } 
    
    let showModal = $state(false);
    let {list}: Props = $props() 

    console.log(list)
    function showAddCustomerModal() {
        showModal = true;
    }
</script>

<section class="container">
    <header class="header">
        <div class="search-container">
            <input class="search-input" type="text">
            <span class="icon icon-search search-icon"></span>
        </div>
        <div class="btn-container">
            <button aria-label="filter" class="btn reactive-btn icon-btn">
                <span class="icon icon-filter"></span>
            </button>
            <button onclick={showAddCustomerModal} aria-label="add customer" class="btn reactive-btn icon-btn">
                <span class="icon icon-plus"></span>
            </button>
        </div>
    </header>
    <div class="body">
        {#each list as customer (customer.id)}
            <div class="customer-card">
                <div class="name-container">
                    <div class="title">
                        {customer.name}, {customer.house_name}
                    </div>
                    <div class="desc">
                        {customer.identification}
                    </div>
                </div>
                <div class="btn-container">
                    <button aria-label="delete" class="btn reactive-btn icon-btn" >
                        <span class="icon icon-trash"></span>
                    </button>
                </div>
            </div>
        {/each}
    </div>
    <Modal bind:showModal title="Add customer">
        <section>
            Hello new customer
        </section>
    </Modal>
</section>

<style>
    .container {
        border: 1px solid var(--color-border);
        box-shadow: 1px 1px var(--color-shadow);
        height: 100%;
        border-radius: var(--b-rad-min);
    }
    .header {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 0.1rem 0.3rem;
        border-bottom: 1px solid var(--color-border);
    }
    .search-container {
        flex: 1;
        height: min-content;
        position: relative;
        display: flex;
        align-items: center;
    }
    .search-icon {
        background-color: gray;
        position: absolute;
        left: 4px;
    }
    .search-input {
        height: 2.5rem;
        border: 1px solid var(--color-border);
        border-radius: var(--b-rad-min);
        width: 100%;
        padding: 3px;
        padding-left: 40px;
        font-size: 1.1rem;
        color: var(--color-icon);
        &:focus {
            outline-color: var(--color-shadow);
        }
    }

    .body {
        padding: 0.3rem;
    }
    .customer-card {
        border: 1px solid var(--color-border);
        border-radius: var(--b-rad-in-min);
        padding: 0.2rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-shadow: 0px 0px var(--color-shadow);
        transition: box-shadow 100ms ease-in-out;


        &:hover {
            box-shadow: 1px 1px var(--color-shadow);
        }
    }
    .title {
        font-size: 1.2rem;
        text-transform: capitalize;   
    }
    .desc {
        font-size: 0.9rem;
        color: var(--color-icon);
    }
</style>