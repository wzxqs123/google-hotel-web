<template>
  <div class="main-content">
    <div class="header">
      <div class="title">Refund Policy</div>
      <div class="revise-date">revised date : 2025-12-10</div>
    </div>

    <div class="company">Haixing Travel Service Co., Ltd. (hereinafter referred to as "we" or "our party")</div>

    <div class="section">
      <div class="section-title">Cancel or change by you</div>
      <div class="paragraph">You can cancel your booking (regarding travel dates, destination, departure point, accommodation, or mode of transport).</div>
      <div class="paragraph">
        You will not automatically have the right to cancel your booking unless permitted by the relevant travel service provider in accordance with its rules and restrictions (which were provided to you prior to your
        booking).
      </div>
      <div class="paragraph">Please read the relevant rules and restrictions so you understand which terms apply to your booking. For example:</div>

      <div class="list">
        <div class="list-item">
          If you have booked accommodation and do not cancel or change your booking before the deadline specified in the relevant cancellation policy, you may be required to pay cancellation or change fees as indicated
          in the relevant rules and restrictions.
        </div>
        <div class="list-item">Some accommodation providers do not allow cancellation or changes after booking.</div>
        <div class="list-item">
          If you booked a "pay upon arrival" reservation and do not check in or cancel your reservation, the property may charge a "no check-in" or cancellation fee in accordance with applicable rules and restrictions.
        </div>
        <div class="list-item">
          If you do not check in after booking, or are unable to use part or all of the booked travel services, you may be responsible for the cost of the unused portion, subject to applicable rules and restrictions.
        </div>
        <div class="list-item">If cancellation affects multiple people on the order, each person on the cancelled order will be charged any applicable cancellation fees.</div>
      </div>

      <div class="paragraph">
        If you wish to cancel or change any part of your booking, and the relevant travel service provider allows such cancellation or change, we may charge you an administrative fee in addition to any charges incurred
        by the travel service provider. If such an administrative fee applies, we will notify you before you agree to the change/cancellation.
      </div>
    </div>

    <div class="section">
      <div class="section-title">Other cancellations or changes</div>
      <div class="paragraph">
        If the full amount of the booking, or any applicable cancellation/change fees or fees related to the booking, is not received within the payment period, we (and the relevant travel service provider) may cancel
        your booking.
      </div>
      <div class="paragraph">
        Due to various reasons (such as overbooking caused by direct connection failures, or accommodation closures due to hurricanes, etc.), travel service providers or we may cancel or change bookings. If this happens,
        we will make reasonable efforts to notify you as soon as possible and, where possible, provide alternative options/assistance or a refund.
      </div>
    </div>

    <div class="section">
      <div class="section-title">Refund</div>
      <div class="paragraph">
        Any refund will be processed through the payment method you used when you initially booked. Such refunds will be handled by the party that received your initial payment. We do not see the travel service
        provider's refund process. Unless otherwise stated during the booking process, our fees are non-refundable.
      </div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style scoped lang="less">
.main-content {
  line-height: 1.6;
  margin: 0px auto;
  max-width: 1160px;
  padding: 0px 20px 20px;
  color: #333;
  background-color: #fff;
}
.header {
  margin-bottom: 40px;
  border-bottom: 3px solid #f0f0f0;
  padding-bottom: 20px;
  text-align: center;
}
.title {
  font-size: 36px;
  font-weight: bold;
  color: #2d3748;
  margin-bottom: 10px;
}
.revise-date {
  font-size: 16px;
  color: #718096;
}
.company {
  font-size: 18px;
  color: #4a5568;
  margin: 30px 0;
  text-align: center;
}
.section {
  margin-bottom: 40px;
}
.section-title {
  font-size: 22px;
  font-weight: bold;
  color: #2d3748;
  margin: 30px 0 20px;
  padding-left: 12px;
  border-left: 4px solid #4299e1;
}
.paragraph {
  font-size: 16px;
  margin: 15px 0;
  line-height: 1.8;
  color: #4a5568;
}
.list {
  margin: 15px 0 15px 30px;
}
.list-item {
  font-size: 16px;
  margin: 12px 0;
  color: #4a5568;
  position: relative;
  padding-left: 10px;
}
.highlight {
  color: #e53e3e;
  font-weight: 500;
}
</style>
