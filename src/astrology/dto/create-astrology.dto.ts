export class CreateAstrologyDto {
  name: string;
  dateOfBirth: string; // ISO date or yyyy-mm-dd
  timeOfBirth?: string; // optional, hh:mm or similar
  placeOfBirth?: string;
  text?: string;
}
