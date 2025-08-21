// example class decorator

function createdDate(created: Function) {
  created.prototype.createdAt = new Date();
}

@createdDate
class Book {
  id;
  createdAt?: Date;

  constructor(id: number) {
    this.id = id;
  }
}

const book = new Book(1);
console.log(book); // Output: Book { id: '00001' }
console.log(book.createdAt); // Output: current date

// example method decorator
function checkIfUserPosted(): MethodDecorator {
  return function (
    target: Object,
    key: string | Symbol,
    descriptor: PropertyDescriptor
  ) {
    const childFunction = descriptor.value;
    console.log(childFunction);

    descriptor.value = function (...args: any[]) {
      if (args[1]) {
        console.log("user already posted");
        return null;
      } else {
        return childFunction.apply(this, args);
      }
    };
  };
}

class Post {
  alreadyPosted = false;

  @checkIfUserPosted()
  post(content: string, alreadyPosted: boolean) {
    this.alreadyPosted = alreadyPosted;
    console.log("posting: " + content);
  }
}

const newPost = new Post();
newPost.post("my first post", newPost.alreadyPosted);
