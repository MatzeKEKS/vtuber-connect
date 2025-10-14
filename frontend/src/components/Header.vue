<template>
    <header class="head">
        <div class="bar">
            <a href="" class="text"> Anmelden </a>
            <div style="margin: 0 5px 0 5px;"></div>
            <a href="/" class="text"> Home </a>
        </div>
    </header>
</template>



<script>

export default{
    name: 'Header',

}

</script>



<style scoped>
.head{
    background: black;
    width: 100%;
    position: sticky;
    top: 0;
    z-index: 100;
}

.bar{
    display: flex;
    justify-content: flex-end;
    padding: 1vh 5%;
}

.text{
    font-weight: 700;
    text-decoration: none;
    color: white;
    border: 1px solid white;
    border-radius: 12px;
    padding: 5px 15px;

}

</style>