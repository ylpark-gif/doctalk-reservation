import { useState } from 'react'
import {
  Button,
  Icon,
  Input,
  Badge,
  Tab,
  TabList,
  TabTrigger,
  TabContent,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationFirst,
  PaginationLast,
} from 'doctalk-design-system'

// Platform icon component
function PlatformIcon({ platform }: { platform: string }) {
  switch (platform) {
    case 'naver':
      return (
        <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#03C75A] text-white text-[11px] font-bold shrink-0">
          N
        </span>
      )
    case 'daegi':
      return (
        <span className="inline-flex items-center justify-center w-5 h-5 shrink-0">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="9" stroke="#F97316" strokeWidth="2" fill="white" />
            <circle cx="10" cy="10" r="4" fill="#F97316" />
          </svg>
        </span>
      )
    case 'kakao':
      return (
        <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#FEE500] text-[#3C1E1E] text-[11px] font-bold shrink-0">
          K
        </span>
      )
    default:
      return null
  }
}

// Status badge component
function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case '예약 신청':
      return <span className="typo-label-01-compact-medium text-foreground">{status}</span>
    case '예약 확정':
      return <Badge variant="success" emphasis="subtle" size="sm">{status}</Badge>
    case '예약 취소':
      return <Badge variant="destructive" emphasis="subtle" size="sm">{status}</Badge>
    default:
      return <span>{status}</span>
  }
}

// Mock data
const reservations = [
  { id: 1, platform: 'naver', platformName: '예약', status: '예약 신청', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 2, platform: 'daegi', platformName: '대기 접수', status: '예약 확정', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 3, platform: 'daegi', platformName: '예약', status: '예약 확정', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 4, platform: 'kakao', platformName: '예약', status: '예약 취소', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 5, platform: 'naver', platformName: '예약', status: '예약 신청', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 6, platform: 'naver', platformName: '예약', status: '예약 신청', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 7, platform: 'naver', platformName: '예약', status: '예약 신청', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 8, platform: 'naver', platformName: '예약', status: '예약 신청', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 9, platform: 'naver', platformName: '예약', status: '예약 신청', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 10, platform: 'naver', platformName: '예약', status: '예약 신청', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
  { id: 11, platform: 'naver', platformName: '예약', status: '예약 신청', name: '김닥톡', phone: '010-1234-5678', product: '보톡스', room: '진료실 1', date: '2025. 5. 24 (화) 오전 10:30', requestDate: '2025. 5. 2 (화) 오전 10:30', confirmDate: '2025. 5. 2 (화) 오전 10:30', cancelReason: '그냥 취소할래요' },
]

function App() {
  const [bannerOpen, setBannerOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <div className="min-h-screen bg-background-secondary">
      {/* Header */}
      <header className="flex items-center justify-between h-14 px-6 bg-white border-b border-border">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect width="24" height="24" rx="4" fill="#00c48c" />
            <path d="M6 8h4v8H6V8zm8 0h4v8h-4V8z" fill="white" />
          </svg>
          <span className="typo-body-01-compact-semibold text-foreground">doctalk</span>
          <span className="typo-body-01-compact-medium text-muted-foreground">닥톡 예약</span>
        </div>
        <Button variant="outline" size="sm">
          닥톡 의원
          <Icon name="expand_more" size={16} />
        </Button>
      </header>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-6 py-6">
        {/* Setup Guide Banner */}
        <div className="bg-primary-muted rounded-xl mb-6 overflow-hidden">
          <button
            onClick={() => setBannerOpen(!bannerOpen)}
            className="w-full flex items-center justify-between px-5 py-3 cursor-pointer bg-transparent border-none"
          >
            <div className="flex items-center gap-2">
              <Icon name="campaign" size={18} className="text-primary" />
              <span className="typo-label-01-compact-semibold text-primary">예약 설정 안내</span>
            </div>
            <div className="flex items-center gap-1 text-primary typo-label-01-compact-medium">
              접기
              <Icon name={bannerOpen ? 'expand_less' : 'expand_more'} size={18} />
            </div>
          </button>

          {bannerOpen && (
            <div className="px-5 pb-5">
              <div className="flex gap-6">
                {/* Step 01 */}
                <div className="flex-1 bg-white rounded-xl p-5 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="typo-label-01-compact-semibold text-primary">01</span>
                      <span className="typo-body-01-compact-semibold text-foreground">플랫폼 연동</span>
                    </div>
                    <p className="typo-label-01-normal-regular text-muted-foreground">
                      네이버, 카카오 연동이 완료되지 않았어요. 연동을 시작할까요?
                    </p>
                  </div>
                  <Button variant="outline" size="sm">연동하기</Button>
                </div>

                {/* Step 02 */}
                <div className="flex-1 bg-white rounded-xl p-5 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="typo-label-01-compact-semibold text-primary">02</span>
                      <span className="typo-body-01-compact-semibold text-foreground">예약 상품 생성</span>
                    </div>
                    <p className="typo-label-01-normal-regular text-muted-foreground">
                      아직 연동하지 않은 플랫폼이 있어요.
                    </p>
                  </div>
                  <Button variant="outline" size="sm">예약 상품 관리</Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Reservation Status Section */}
        <div>
          <h2 className="typo-title-01-normal-semibold text-foreground mb-4">예약 현황</h2>

          {/* Tabs */}
          <Tab defaultValue="request" size="default">
            <TabList bordered>
              <TabTrigger value="request">
                <span className="flex items-center gap-1.5">
                  예약 신청
                  <Badge variant="success" emphasis="solid" size="sm" number>2</Badge>
                </span>
              </TabTrigger>
              <TabTrigger value="confirmed">예약 확정</TabTrigger>
              <TabTrigger value="cancelled">예약 취소</TabTrigger>
            </TabList>

            <TabContent value="request">
              {/* Filters */}
              <div className="flex items-center gap-2 mb-4">
                <Select size="sm">
                  <SelectTrigger className="w-[100px]">
                    <SelectValue placeholder="예약일" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="reservation">예약일</SelectItem>
                    <SelectItem value="request">신청일</SelectItem>
                    <SelectItem value="confirm">확정일</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-1 border border-input rounded-lg h-8 px-2">
                  <button className="p-0.5 hover:bg-muted rounded transition-colors border-none bg-transparent cursor-pointer">
                    <Icon name="chevron_left" size={16} className="text-muted-foreground" />
                  </button>
                  <span className="typo-label-01-compact-medium text-foreground px-2 whitespace-nowrap">
                    2025. 5. 22 - 5. 29
                  </span>
                  <button className="p-0.5 hover:bg-muted rounded transition-colors border-none bg-transparent cursor-pointer">
                    <Icon name="chevron_right" size={16} className="text-muted-foreground" />
                  </button>
                </div>

                <Select size="sm">
                  <SelectTrigger className="w-[160px]">
                    <div className="flex items-center gap-1.5">
                      <Icon name="domain" size={16} className="text-muted-foreground" />
                      <SelectValue placeholder="플랫폼 선택" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="naver">네이버</SelectItem>
                    <SelectItem value="kakao">카카오</SelectItem>
                  </SelectContent>
                </Select>

                <Select size="sm">
                  <SelectTrigger className="w-[170px]">
                    <div className="flex items-center gap-1.5">
                      <Icon name="shopping_bag" size={16} className="text-muted-foreground" />
                      <SelectValue placeholder="예약 상품 선택" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="botox">보톡스</SelectItem>
                    <SelectItem value="filler">필러</SelectItem>
                  </SelectContent>
                </Select>

                <Select size="sm">
                  <SelectTrigger className="w-[100px]">
                    <SelectValue placeholder="예약자" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">예약자</SelectItem>
                    <SelectItem value="phone">전화번호</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-1">
                  <Input
                    size="sm"
                    placeholder="예약자 이름 검색"
                    className="w-[160px]"
                  />
                  <Button variant="outline" size="icon-sm">
                    <Icon name="search" size={16} />
                  </Button>
                </div>
              </div>

              {/* Total Count */}
              <p className="typo-label-01-normal-regular text-muted-foreground mb-3">전체 2000개</p>

              {/* Table */}
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>플랫폼</TableHead>
                    <TableHead>예약 상태</TableHead>
                    <TableHead>예약자</TableHead>
                    <TableHead>방문자</TableHead>
                    <TableHead>예약 상품</TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        예약 일시
                        <Icon name="arrow_downward" size={14} className="text-muted-foreground" />
                      </div>
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        예약 신청 일시
                        <Icon name="arrow_downward" size={14} className="text-muted-foreground" />
                      </div>
                    </TableHead>
                    <TableHead>확정 일시</TableHead>
                    <TableHead>취소 사유</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reservations.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <PlatformIcon platform={r.platform} />
                          <span className="typo-label-01-compact-regular text-foreground">{r.platformName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={r.status} />
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="typo-label-01-compact-medium text-foreground">{r.name}</div>
                          <div className="typo-caption-01-normal-regular text-muted-foreground">{r.phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="typo-label-01-compact-medium text-foreground">{r.name}</div>
                          <div className="typo-caption-01-normal-regular text-muted-foreground">{r.phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="typo-label-01-compact-medium text-foreground">{r.product}</div>
                          <div className="typo-caption-01-normal-regular text-muted-foreground">{r.room}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="typo-label-01-compact-regular text-foreground whitespace-nowrap">{r.date}</span>
                      </TableCell>
                      <TableCell>
                        <span className="typo-label-01-compact-regular text-foreground whitespace-nowrap">{r.requestDate}</span>
                      </TableCell>
                      <TableCell>
                        <span className="typo-label-01-compact-regular text-foreground whitespace-nowrap">{r.confirmDate}</span>
                      </TableCell>
                      <TableCell>
                        <span className="typo-label-01-compact-regular text-foreground">{r.cancelReason}</span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Pagination */}
              <div className="mt-6">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationFirst href="#" />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationPrevious href="#" />
                    </PaginationItem>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          isActive={page === currentPage}
                          onClick={(e) => {
                            e.preventDefault()
                            setCurrentPage(page)
                          }}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext href="#" />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLast href="#" />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            </TabContent>

            <TabContent value="confirmed">
              <p className="text-muted-foreground py-8 text-center">예약 확정 내역이 표시됩니다.</p>
            </TabContent>

            <TabContent value="cancelled">
              <p className="text-muted-foreground py-8 text-center">예약 취소 내역이 표시됩니다.</p>
            </TabContent>
          </Tab>
        </div>
      </main>
    </div>
  )
}

export default App
