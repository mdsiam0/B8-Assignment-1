// Problem 01
function multiplyValue(value: number, multiplier?: number): number {
  return value * (multiplier ?? 2);
}

// Problem 02
function processInput(input: string | number | boolean): string | number {
  if (typeof input === "string") {
    return input.trim().toLowerCase();
  } else if (typeof input === "number") {
    return input * 10;
  } else if (typeof input === "boolean") {
    if (input === true) {
      return "Active";
    }
    return "Inactive";
  }
}

// Problem 03
function formatCoordinate(coord: readonly [number, number, string]): string {
  const [latitude, longitude, locationName] = coord;
  return `Location: ${locationName} (${latitude}, ${longitude})`;
}

// Problem 04
function concatenateArrays<T>(...arrays: T[] []): T[] {
  const result: T[] = [];
  for (const arr of arrays) {
    result.push(...arr);
  }
  return result;
}

// Problem 05
interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

function getPopularCourses(courses: Course[], minStudents: number): Course[] {
  return courses.filter((course) => course. isPublished && course.students >= minStudents);
}
