import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from '../services/auth';

describe('AuthService', () => {
  let service: AuthService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should login and store token', () => {
    const credentials = { email: 'test@example.com', password: 'password123' };
    const response = { token: 'mock-token' };

    service.login(credentials).subscribe(res => {
      expect(res).toEqual(response);
      expect(localStorage.getItem('token')).toBe('mock-token');
    });

    const req = httpTestingController.expectOne('http://localhost:3000/api/auth/login');
    req.flush(response);
  });
});
