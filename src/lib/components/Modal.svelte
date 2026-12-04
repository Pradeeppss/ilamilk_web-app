<script lang="ts">
    import type {Snippet} from "svelte"
    interface Props {
        showModal: boolean;
        children: Snippet;
        title: string;
    }
    let { showModal = $bindable(), title, children} : Props = $props()
    let dialog: HTMLDialogElement | undefined = $state(); 

    $effect(() => {
        if (showModal) {
            dialog?.showModal() 
        }else {
            dialog?.close();
        } 
    })

    function onClose() {
        showModal = false
    }
    function onModalClick(e: MouseEvent) {
        if (e.target === dialog) dialog.close();
    }

</script>

<dialog bind:this={dialog} onclose={onClose} onclick={onModalClick} class="dialog">
    <header class="header">
        <div class="title">{title}</div>
        <button onclick={() => dialog?.close()} aria-label="close modal" class="close-btn  btn">
            <span class="icon icon-close"></span>
        </button>
    </header>
    <section class="body">
        {@render children()}
    </section>
</dialog>

<style>
    .dialog{
        padding: 0px;
        border: 1px solid var(--color-border);
        border-radius: var(--b-rad-med);
    }
    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.3rem 0.3rem;
        min-width: 20rem;
    }
    .title {
        font-size: 1.3rem;
        font-weight: bold;
        padding-inline: 0.4rem;
    }
    .close-btn{
        padding: 0px;
        height: min-content;

        &:hover {
            background-color: var(--color-active);
        }
    }

    .body {
        padding: 0.5rem 0.7rem;
    }
</style>