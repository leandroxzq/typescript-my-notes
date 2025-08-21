// example
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
function MyDecorator() {
    console.log("init decorator");
    return function (target, propertyKey, descriptor) {
        console.log("executing decorator");
        console.log(target);
        console.log(propertyKey);
        console.log(descriptor);
    };
}
var MyDecoratorsClass = function () {
    var _a;
    var _instanceExtraInitializers = [];
    var _testing_decorators;
    return _a = /** @class */ (function () {
            function MyDecoratorsClass() {
                __runInitializers(this, _instanceExtraInitializers);
            }
            MyDecoratorsClass.prototype.testing = function () {
                console.log("Finished testing method in MyDecoratorsClass");
            };
            return MyDecoratorsClass;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _testing_decorators = [MyDecorator()];
            __esDecorate(_a, null, _testing_decorators, { kind: "method", name: "testing", static: false, private: false, access: { has: function (obj) { return "testing" in obj; }, get: function (obj) { return obj.testing; } }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
var instance = new MyDecoratorsClass();
instance.testing(); // Output: Testing method in MyDecoratorsClass
// multi decorators
function a() {
    return function (target, propertyKey, descriptor) {
        console.log("executing a decorator");
    };
}
function h() {
    return function (target, propertyKey, descriptor) {
        console.log("executing h decorator");
    };
}
var MyDecoratorsClass2 = function () {
    var _a;
    var _instanceExtraInitializers = [];
    var _testing_decorators;
    return _a = /** @class */ (function () {
            function MyDecoratorsClass2() {
                __runInitializers(this, _instanceExtraInitializers);
            }
            MyDecoratorsClass2.prototype.testing = function () {
                console.log("Finished testing method in MyDecoratorsClass2");
            };
            return MyDecoratorsClass2;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _testing_decorators = [a(), h()];
            __esDecorate(_a, null, _testing_decorators, { kind: "method", name: "testing", static: false, private: false, access: { has: function (obj) { return "testing" in obj; }, get: function (obj) { return obj.testing; } }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
var instance2 = new MyDecoratorsClass2();
instance2.testing(); // Output: Finished testing method in MyDecoratorsClass2
// class decorator
function ClassDecorator(constructor) {
    console.log("ClassDecorator executed");
    console.log(constructor);
    if (constructor.name === "UserDecorator") {
        console.log("UserDecorator class detected");
    }
}
var UserDecorator = function () {
    var _classDecorators = [ClassDecorator];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var UserDecorator = _classThis = /** @class */ (function () {
        function UserDecorator_1(name) {
            this.name = name;
        }
        return UserDecorator_1;
    }());
    __setFunctionName(_classThis, "UserDecorator");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        UserDecorator = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return UserDecorator = _classThis;
}();
var user = new UserDecorator("John Doe");
console.log(user);
// Method decorator
function enumerable2(value) {
    return function (target, propertyKey, descriptor) {
        descriptor.enumerable = value;
    };
}
var MachineClass = function () {
    var _a;
    var _instanceExtraInitializers = [];
    var _showName_decorators;
    return _a = /** @class */ (function () {
            function MachineClass(name) {
                this.name = __runInitializers(this, _instanceExtraInitializers);
                this.name = name;
            }
            MachineClass.prototype.showName = function () {
                console.log(this);
                console.log("Machine name is: ".concat(this.name));
            };
            return MachineClass;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _showName_decorators = [enumerable2(true)];
            __esDecorate(_a, null, _showName_decorators, { kind: "method", name: "showName", static: false, private: false, access: { has: function (obj) { return "showName" in obj; }, get: function (obj) { return obj.showName; } }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
var machine = new MachineClass("Excavator");
machine.showName(); // Output: Machine name is: Excavator
// Accessor decorator
var MosterClass = function () {
    var _a;
    var _instanceExtraInitializers = [];
    var _get_showname_decorators;
    return _a = /** @class */ (function () {
            function MosterClass(name, age) {
                this.name = __runInitializers(this, _instanceExtraInitializers);
                this.name = name;
                this.age = age;
            }
            Object.defineProperty(MosterClass.prototype, "showname", {
                get: function () {
                    return this.name;
                },
                enumerable: false,
                configurable: true
            });
            Object.defineProperty(MosterClass.prototype, "showage", {
                get: function () {
                    return this.age;
                },
                enumerable: false,
                configurable: true
            });
            return MosterClass;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _get_showname_decorators = [enumerable2(false)];
            __esDecorate(_a, null, _get_showname_decorators, { kind: "getter", name: "showname", static: false, private: false, access: { has: function (obj) { return "showname" in obj; }, get: function (obj) { return obj.showname; } }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
var chamander = new MosterClass("Chamber", 20);
console.log(chamander); // Output: Chamber
// property decorator
function formatNumber() {
    return function (target, propertyKey) {
        var value;
        var getter = function () {
            return value;
        };
        var setter = function (newValue) {
            value = newValue.padStart(5, "0");
        };
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
        });
    };
}
var ID2 = function () {
    var _a;
    var _id_decorators;
    var _id_initializers = [];
    var _id_extraInitializers = [];
    return _a = /** @class */ (function () {
            function ID2(id) {
                this.id = __runInitializers(this, _id_initializers, void 0);
                __runInitializers(this, _id_extraInitializers);
                this.id = id;
            }
            return ID2;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _id_decorators = [formatNumber()];
            __esDecorate(null, null, _id_decorators, { kind: "field", name: "id", static: false, private: false, access: { has: function (obj) { return "id" in obj; }, get: function (obj) { return obj.id; }, set: function (obj, value) { obj.id = value; } }, metadata: _metadata }, _id_initializers, _id_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
var idInstance = new ID2("12345");
console.log(idInstance); // Output: ID { id: '12345' }
