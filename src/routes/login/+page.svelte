<section class="container">
    <div class="left-section">
        <section class="login-container shadow-med">
            <h1 class="logo">Ilamilk</h1>
            <div class="form-container">
                <form action="?/login">
                    <label for="username" class="input-label">
                        username: 
                        <input class="text-input" type="text" name="username"/>
                    </label>
                    <label for="password" class="input-label">
                        password: 
                        <input class="text-input" type="text" name="password"/>
                    </label>
                    <button class="btn-primary login-btn shadow-min">Login</button>
                </form>
            </div>
        </section>
    </div>
    <div>
        <a href="https://www.vecteezy.com/free-photos/milk-products">Milk Products Stock photos by Vecteezy</a>
    </div>
</section>

<style>
    .container {
        background-color: beige;
        background-image: url(../../lib/assets/background.jpeg);
        background-size: cover;
        width: 100vw;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .left-section {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: min(100%, 900px);
        margin-left: auto;
    }
    .login-container {
        background-color: white;
        display: flex;
        flex-direction: column;
        padding: 1.8rem 1.5rem;
        border-radius: var(--b-rad-min);
        border: 1px solid var(--color-border);
        gap: 1rem;
        margin-bottom: 10rem;
    }
    .logo {
        /* background-color: red; */
        text-align: center;
        margin: 0rem 0.5rem;
    }
    .form-container {

        form{
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }
    }

</style>