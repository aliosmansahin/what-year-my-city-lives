import cities from "@/data/cities/tr.json";

type BodyType = {
    city1: string;
    city2: string;
    yearDifference: number;
}

export default function CheckBody(body: BodyType) {
    const city1 = cities.find((city) => city.id === body.city1);
    const city2 = cities.find((city) => city.id === body.city2);

    if (city1 && city2 && city1.id != city2.id) {
        //TODO: Add if necessary
    }
    else {
        throw "bad-request";
    }

    if (body.yearDifference <= 25 && body.yearDifference >= 1) {
        //TODO: Add if necessary
    }
    else {
        throw "bad-request";
    }
}