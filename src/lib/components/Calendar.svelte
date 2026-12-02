<script lang="ts">
	import { untrack } from "svelte";
	import { DAYS, MONTHS, type Day } from "./types";

    
    interface Props {
        onDaySelection?: (day: Day) => void, 
        onMonthChange?: (month: number, year: number) => void
    }

    const {onDaySelection, onMonthChange}: Props = $props()
    
    const today = new Date();
    const thisMonth = today.getMonth();
    const thisYear = today.getFullYear();
    const thisDate = today.getDate();

    let dates: Day[] = $state(initMonth(thisMonth, thisYear));
    let currMonth = $state(thisMonth); 
    let currYear = $state(thisYear);
    let activeDay = $state(`${thisDate}_${thisMonth}_${thisYear}`);

    $effect(() => {
        const selected_day = untrack(() => dates).filter(d => d.key === activeDay)
        if(onDaySelection){
            onDaySelection({...selected_day[0]});
        }
    })
    
    function initMonth(month: number, year: number): Day[] {
        // console.log(month, year)
        const days: Day[] = [];
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInCurrMonth = new Date(year, month + 1, 0).getDate();
        const daysInLastMonth = new Date(year, month, 0).getDate();
        let m;
        let y;

        let count = 1;
        let iterationCount = Math.max(daysInCurrMonth + firstDayOfMonth, 35); 
        for (let i = 0; i < iterationCount; i++) {
            const dayOfTheWeek = i % 7;
            const disabled = (i < 6 && i < firstDayOfMonth) || (i >= daysInCurrMonth + firstDayOfMonth);  
            let date;
            if (i < firstDayOfMonth) {
                date = daysInLastMonth - (firstDayOfMonth - i - 1);
                m = getPrevMonthYear(month, year)[0]
                y = getPrevMonthYear(month, year)[1]
            }else if (i >= firstDayOfMonth && i < (daysInCurrMonth + firstDayOfMonth)) {
                date = i - firstDayOfMonth + 1;
                m = month;
                y = year; 
            }else {
                date = count;
                m = getNextMonthYear(month, year)[0];
                y = getNextMonthYear(month, year)[1];
                count++;
            }
            let day: Day = {
                disabled,
                date: date,
                month: m,
                year: y,
                day: DAYS[dayOfTheWeek],
                key: `${date}_${m}_${y}`, 
                isToday: (m === thisMonth) && (y === thisYear) && (date === thisDate),
            };
            if(i >= 35) {
                days[i - 35] = day;
                continue;
            }
            days.push(day);
        }
        return days
    }

    function handleDaySelection(event: MouseEvent, date: Day) {
        const target = event.currentTarget as HTMLButtonElement;
        target.parentElement?.querySelectorAll(".selected-day")?.forEach(e => e.classList.remove("selected-day"));
        target.classList.add("selected-day")
        activeDay = date.key;  
    }

    function showToPrevMonth() {
        currMonth = currMonth === 0 ? 11 : currMonth - 1;
        currYear = currMonth === 11 ? currYear - 1 : currYear;
        
        dates = initMonth(currMonth, currYear);
        if(onMonthChange) {
            onMonthChange(currMonth, currYear)
        } 
    }
    
    function showToNextMonth() {
        currMonth = currMonth === 11 ? 0 : currMonth + 1;
        currYear = currMonth === 0 ? currYear + 1 : currYear;
        
        dates = initMonth(currMonth, currYear);
        if(onMonthChange){
            onMonthChange(currMonth, currYear)
        } 
    }

    function getPrevMonthYear(month: number, year:number): [number, number] {
        if (month === 0) {
            return [ 11, year - 1]
        } 
        return [month - 1 , year];
    }
    function getNextMonthYear(month: number, year:number): [number, number] {
        if (month === 11) {
            return [ 0, year + 1]
        } 
        return [month + 1 , year];
    }

</script>


<section class="calender-container">
    <div class="header">
        <button onclick={showToPrevMonth} aria-label="previous month" class="icon-btn nav-btn nav-btn-left"><span class="icon icon-left"></span></button>
        <div class="flex month-year-card">
            <div class="month">( {currYear} )</div>
            <div class="month">{MONTHS[currMonth]}</div>
        </div>
        <button onclick={showToNextMonth} aria-label="next month" class="icon-btn nav-btn nav-btn-right"><span class="icon icon-right "></span></button>
    </div>
    <div class="body">
        <div class="day-header">
            {#each DAYS as day (day)}
                <div class="day-header-item" >{day}</div>
            {/each}
        </div>
        <div class="day-body">
            {#each dates as date (date.key)}
                <button onclick={(event) => handleDaySelection(event, date)} aria-label="day" class={[`btn reactive-btn day-btn` + (date.isToday ? " is-today" : "") + (activeDay === date.key ? " selected-day" : "")]}  disabled={date.disabled}>
                    {date.date}
                </button>
            {/each}
        </div>  
    </div>
</section>


<style>
    .calender-container {
        border: 1px solid var(--color-border);
        box-shadow: 1px 1px var(--color-shadow);
        border-radius: var(--b-rad-min);
        height: 100%;
        display: grid;
        grid-template-rows: min-content 1fr;
        padding: 1px;
    }
    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid var(--color-border);
        padding: 1px;
    }
    .month-year-card {
        width: 190px;
    }
    .month {
        font-weight: 700;
        font-size: 1.3rem;
    }
    .nav-btn {
        /* border: none; */
        border-bottom-right-radius: 0;
        border-bottom-left-radius: 0;
        box-shadow: none;
        &:hover {
            background-color: var(--color-active);
        }
        &:active {
            opacity: 0.6;
        }
    }
    .nav-btn-left{
        border-top-right-radius: 0;
        border-top-left-radius: var(--b-rad-in-min);
    }
    .nav-btn-right{
        border-top-left-radius: 0;
        border-top-right-radius: var(--b-rad-in-min);
    }

    .body {
        display: grid;
        grid-template-rows: min-content 1fr;
        gap: 1px;
    }
    .day-header {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
        gap: 1px;
    }
    .day-header-item {
        border: 1px solid var(--color-border);
        text-align: center;
        padding: 0.8rem;
        font-size: 0.9rem;
        color: black;
        background-color: var(--color-shadow);
    }
    .day-body {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
        gap: 1px;
    }
    .day-btn {
        border: 1px solid var(--color-border);
        color: var(--color-icon);
        font-size: 1.1rem;
        font-weight: 600;

        &:disabled {
            background-color: rgb(241, 241, 241);
            color: var(--color-shadow);
        }
        &:nth-child(7n+1),
        &:nth-child(7n+7) {
            color: var(--color-secondary);
        }
    }

    .is-today {
        position: relative;
        &::before {
            content: "";
            display: block;
            position: absolute;
            width: 0.8rem;
            aspect-ratio: 1;
            top: 5px;
            right: 5px;
            background-color: var(--color-primary);
            border-radius: 100rem;
        }
    }
    .selected-day {
        outline: 2px solid var(--color-secondary);
        outline-offset: -5px;
    }
</style>