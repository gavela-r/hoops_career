class Team{
    id: number;
    city: string;
    abbreviation: string;
    conference: string;
    division: string;

    constructor(id: number, city: string, abbreviation: string, conference: string, division:string){
        this.id = id;
        this.city = city;
        this.abbreviation = abbreviation;
        this.conference = conference;
        this.division = division;
    }


    get City(): string{
        return this.city;
    }

    get Abbreviation(): string{
        return this.abbreviation;
    }

    get Conference(): string{  
        return this.conference;
    }

    get Division(): string{
        return this.division;
    }
}

export { Team }