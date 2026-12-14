class Player{
    id: number;
    team_id: number;
    first_name: string;
    last_name: string;
    position: string;
    height_cm: number;
    weight_kg: number;
    overall: number;

    constructor(id: number, team_id: number, first_name: string, last_name: string, position: string, height_cm: number, weught_kg: number, overall: number){
        this.id = id;
        this.team_id = team_id;
        this.first_name = first_name;
        this.last_name = last_name;
        this.position = position;
        this.height_cm = height_cm;
        this.weight_kg = weught_kg;
        this.overall = overall;
    }

    get FullName(): string{
        return `${this.first_name} ${this.last_name}`;
    }

    get FirstName(): string{
        return this.first_name
    }

    get LastName(): string {
        return this.last_name
    }

    get Position(): string{
        return this.position;
    }

    get Height(): number{
        return this.height_cm;
    }

    get Weight(): number{
        return this.weight_kg;
    }

    get Overall(): number{
        return this.overall;
    }

}

export { Player};