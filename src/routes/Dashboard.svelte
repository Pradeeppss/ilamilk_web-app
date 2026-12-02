<script lang="ts">
    import Calendar from "#lib/components/Calendar.svelte";
    import CustomerList from "#lib/components/CustomerList.svelte";
	import type { Day } from "#lib/components/types.ts";
	import type { Customer } from "#lib/types.ts";

    type Props = {
        customers: Customer[]
    } 

    let {customers}: Props = $props()
    let date = $state(new Date().toLocaleDateString())
    
    function onDaySelection(day: Day) {
        date = `${day.date}/${day.month}/${day.year}`
    }

    function onMonthChange(month: number, year: number) {
        console.log(month, year)
    }

</script>

<section class="grid-container">
    <div class="grid-item item-one">
        <CustomerList list={customers} />
    </div>
    <div class="grid-item item-two">
        <Calendar
            {onDaySelection}
            {onMonthChange}
        />
    </div>
    <div class="grid-item item-three">
        <h2 class="details-header">{date}</h2>
    </div>
</section>


<style>
    .grid-container {
        display: grid;
        grid-template-columns: 1fr 1fr ;
        height: 100%;
        gap: 1rem;
        padding: 1rem;
    }
    .grid-item {
        height: 100%;
    }
    .item-one {
        grid-row: span 2;
    }
    .item-three {
        border: 1px solid var(--color-border);
        box-shadow: 1px 1px var(--color-shadow);
        padding: 0.5rem;
    }
    .details-header {
        margin: 0;
    }
</style>