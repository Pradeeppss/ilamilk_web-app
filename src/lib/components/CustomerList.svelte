<script lang="ts">
	import type { Customer } from "#lib/types.ts";
    import Modal from "./Modal.svelte";

    type Props = {
        list: Customer[]
    } 
    
    let showModal = $state(false);
    let {list}: Props = $props() 


    function handleSubmit(e: SubmitEvent) {
        e.preventDefault()
        // e.stopPropagation()
        const form =  e.currentTarget as HTMLFormElement;
        if(!form) return;
        const data = new FormData(form)
        console.log(data)

    }


    function showAddCustomerModal() {
        showModal = true;
    }

    function handleFormCancel() {
        showModal = false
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
    <Modal bind:showModal title="Add New Customer">
        <form onsubmit={handleSubmit}>
            <div class="input-container">
                <label for="name">Name</label>
                <input type="text" name="name" id="name">
            </div>
            <div class="input-container">
                <label for="house_name">House name</label>
                <input type="text" name="house_name" id="house_name">
            </div>
            <div class="input-container">
                <label for="identification">Description</label>
                <input type="text" name="identification" id="identification">
            </div>
            <div class="input-container">
                <label for="amount_unit">Units</label>
                <input type="number" step="0.5" name="amount_unit" id="amount_unit">
            </div>
            <div class="input-container">
                <label for="discount_per_day">Discount per day</label>
                <input type="number" name="discount_per_day" id="discount_per_day">
            </div>
            <div class="input-container">
                <label for="discount_per_unit">Discount per unit</label>
                <input type="number" name="discount_per_unit" id="discount_per_unit">
            </div>

            <div class="btn-container">
                <button type="button" onclick={handleFormCancel} class="btn reactive-btn btn-cancel">Cancel</button>
                <button class="btn reactive-btn btn-primary">Create</button>
            </div>
        </form>
        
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

    /* modal */
    .input-container {
        display: flex;
        flex-direction: column;
        /* gap: 0.1rem; */
        margin-bottom: 0.5rem;

        label {
            /* color: var(--color-icon); */
            text-transform: capitalize;
        }
        input {
            height: 2.3rem;
            padding: 0.3rem;
        }
    }
    .btn-container {
        display: flex;
        justify-content: right;
        gap: 0.5rem;
    }
</style>