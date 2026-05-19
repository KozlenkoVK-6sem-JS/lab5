<template>
    <div>
        <h1>Clicker</h1>

        <h2>Один кликер для задания 4</h2>
        <Clicker />

        <h2>Сотня кликеров, для заданий 5...9</h2>
            <Clicker
                v-for="n in 100"
                :key="n"
                :amount="n % 5 === 0 ? 5 : 1"
                @button-clicked="onClicked(n)"
            >
                <button>Кликер {{ n }}</button>
            </Clicker>
    </div>
</template>

<script setup>
import Clicker from './components/Clicker.vue';

function onClicked(n) {
    alert(`Clicker ${n} clicked!`);
}
</script>

<style>
.btn-wrap { margin-bottom: 32px; }
</style>