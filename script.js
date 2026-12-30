
const billingToggle = document.getElementById("billingToggle");
const pricingCards = document.getElementById("pricingCards");

const plans = [
    {
        name: "Basic",
        monthly: 199,
        yearly: 1999,
        badge: "",
        features: ["1 Website", "Basic Support", "5 GB Storage"]
    },
    {
        name: "Pro",
        monthly: 499,
        yearly: 4999,
        badge: "Popular",
        features: ["5 Websites", "Priority Support", "50 GB Storage"]
    },
    {
        name: "Premium",
        monthly: 999,
        yearly: 9999,
        badge: "Best Value",
        features: ["Unlimited Websites", "24/7 Support", "200 GB Storage"]
    }
];

function displayPlans() {
    const yearly = billingToggle.checked;

    pricingCards.innerHTML = "";

    plans.forEach(plan => {
        const card = document.createElement("div");
        card.className = "card";

        const badge = document.createElement("div");
        badge.className = "ribbon";

        if (plan.badge === "Best Value") {
            badge.classList.add("best");
        }

        badge.textContent = plan.badge;

        if (plan.badge) {
            card.appendChild(badge);
        }

        const heading = document.createElement("h2");
        heading.textContent = plan.name;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + (yearly ? plan.yearly : plan.monthly);

        const period = document.createElement("small");
        period.textContent = yearly ? " / year" : " / month";
        price.appendChild(period);

        const list = document.createElement("ul");

        plan.features.forEach(feature => {
            const item = document.createElement("li");
            item.textContent = "✓ " + feature;
            list.appendChild(item);
        });

        const button = document.createElement("button");
        button.textContent = "Choose Plan";

        card.appendChild(heading);
        card.appendChild(price);
        card.appendChild(list);
        card.appendChild(button);

        pricingCards.appendChild(card);
    });
}

billingToggle.addEventListener("change", displayPlans);

displayPlans();
